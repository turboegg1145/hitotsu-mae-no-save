// A small CLAP front end for the local sfizz library. Each descriptor is
// bound to one specific SFZ, so switching machines doesn't require a path edit.
// All sample loading, articulations, pitch, envelopes, etc. are sfizz's.
#include <clap/clap.h>
#include <sfizz.h>
#include <filesystem>
#include <algorithm>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <new>
#include <string>
namespace fs=std::filesystem;
namespace {
const char *const features[]={CLAP_PLUGIN_FEATURE_INSTRUMENT,CLAP_PLUGIN_FEATURE_SAMPLER,CLAP_PLUGIN_FEATURE_STEREO,nullptr};
struct Program { clap_plugin_descriptor_t desc; const char *path; int voices; };
#define PROGRAM(id,title,file,poly) {{CLAP_VERSION,"local.migimimi.sfizz." id,title,"SFZ | Migimimi","https://sfz.tools/sfizz/","","","1.0.0",file,features},file,poly}
#define G "Session/"
#define B "karoryfer.growlybass-master/"
const Program programs[]={
 PROGRAM("pearl","Black Pearl 2023","BLACK_PEARL_2023_repack/Black_Pearl_2023_repack.sfz",48),
 PROGRAM("green","Green Twang",G "green_ord.sfz",24),
 PROGRAM("solo","Green Lead",G "green_solo.sfz",24),
 PROGRAM("black","Black Twang",G "black_ord.sfz",24),
 PROGRAM("greenmuted","Green Staccato",G "green_stac.sfz",16),
 PROGRAM("bass","Growlybass Clean",B "growlybass_clean.sfz",16),
};
fs::path root;
struct Player {
   clap_plugin_t plug{};
   const Program* pg;
   sfizz_synth_t* s=nullptr;
   double rate=48000;
   bool offline=false;
   static Player& of(const clap_plugin_t*p) { return *static_cast<Player*>(p->plugin_data); }
   explicit Player(const Program& pr):pg(&pr) {
      plug.desc=&pg->desc;plug.plugin_data=this;
      plug.init=[](const clap_plugin_t* p){
        auto& a=of(p);a.s=sfizz_create_synth();if(!a.s)return false;
        sfizz_set_num_voices(a.s,a.pg->voices);
        sfizz_set_preload_size(a.s,4096);
        sfizz_set_sample_rate(a.s,48000);
        sfizz_set_sample_quality(a.s,SFIZZ_PROCESS_FREEWHEELING,8);
        sfizz_set_sample_quality(a.s,SFIZZ_PROCESS_LIVE,4);
        auto path=root/a.pg->path;
        bool ok=sfizz_load_file(a.s,path.c_str())&&sfizz_get_num_regions(a.s)>0;
        fprintf(stderr,"[local sfizz] %s: %d regions, %s\n",a.pg->desc.name,sfizz_get_num_regions(a.s),ok?"OK":"ERROR");
        return ok;
      };
      plug.destroy=[](const clap_plugin_t* p){auto& a=of(p);if(a.s)sfizz_free(a.s);delete &a;};
      plug.activate=[](const clap_plugin_t*p,double sr,uint32_t,uint32_t mx){
        auto& a=of(p);a.rate=sr;sfizz_set_sample_rate(a.s,sr);sfizz_set_samples_per_block(a.s,mx);return true;
      };
      plug.deactivate=[](const clap_plugin_t*p){sfizz_all_sound_off(of(p).s);};
      plug.start_processing=[](const clap_plugin_t*){return true;};
      plug.stop_processing=[](const clap_plugin_t*){};
      plug.reset=[](const clap_plugin_t*p){sfizz_all_sound_off(of(p).s);};
      plug.on_main_thread=[](const clap_plugin_t*){};
      plug.process=[](const clap_plugin_t*p,const clap_process_t* proc)->clap_process_status{
         auto s=of(p).s;
         if(!proc->audio_outputs_count||!proc->audio_outputs[0].data32||proc->audio_outputs[0].channel_count<2)return CLAP_PROCESS_ERROR;
         if(proc->transport&&(proc->transport->flags&CLAP_TRANSPORT_HAS_TEMPO))
            sfizz_send_bpm_tempo(s,0,proc->transport->tempo);
         auto list=proc->in_events;
         if(list)for(uint32_t i=0;i<list->size(list);++i) {
            auto e=list->get(list,i);
            if(e->space_id!=CLAP_CORE_EVENT_SPACE_ID||e->type!=CLAP_EVENT_MIDI)continue;
            auto d=reinterpret_cast<const clap_event_midi_t*>(e)->data;
            switch(d[0]&0xf0) {
               case 0x90:if(d[2]){sfizz_send_note_on(s,e->time,d[1],d[2]);break;} [[fallthrough]];
               case 0x80:sfizz_send_note_off(s,e->time,d[1],d[2]);break;
               case 0xb0:sfizz_send_cc(s,e->time,d[1],d[2]);break;
               case 0xe0:sfizz_send_pitch_wheel(s,e->time,int(d[1])+128*int(d[2])-8192);break;
               default:break;
            }
         }
         sfizz_render_block(s,proc->audio_outputs[0].data32,2,proc->frames_count);
         proc->audio_outputs[0].constant_mask=0;
         return CLAP_PROCESS_CONTINUE;
      };
      plug.get_extension=[](const clap_plugin_t*,const char* id)->const void*{
         static const clap_plugin_audio_ports_t audio{
           [](const clap_plugin_t*,bool in){return in?0u:1u;},
           [](const clap_plugin_t*,uint32_t n,bool in,clap_audio_port_info_t* o){
             if(n||in)return false;
             *o={};o->id=0;o->flags=CLAP_AUDIO_PORT_IS_MAIN;o->channel_count=2;
             strcpy(o->name,"Stereo");o->port_type=CLAP_PORT_STEREO;o->in_place_pair=CLAP_INVALID_ID;return true;
           }};
         static const clap_plugin_note_ports_t notes{
           [](const clap_plugin_t*,bool in){return in?1u:0u;},
           [](const clap_plugin_t*,uint32_t n,bool in,clap_note_port_info_t* o){
             if(n||!in)return false;
             *o={};o->id=0;o->supported_dialects=o->preferred_dialect=CLAP_NOTE_DIALECT_MIDI;
             strcpy(o->name,"MIDI");return true;
           }};
         static const clap_plugin_render_t render{
           [](const clap_plugin_t*){return false;},
           [](const clap_plugin_t*p,clap_plugin_render_mode m){
             auto& a=of(p);a.offline=(m==CLAP_RENDER_OFFLINE);
             if(a.offline)sfizz_enable_freewheeling(a.s);else sfizz_disable_freewheeling(a.s);
             return true;
           }};
         static const clap_plugin_tail_t tail{[](const clap_plugin_t*p){return uint32_t(of(p).rate*6);}};
         if(!strcmp(id,CLAP_EXT_AUDIO_PORTS))return &audio;
         if(!strcmp(id,CLAP_EXT_NOTE_PORTS))return &notes;
         if(!strcmp(id,CLAP_EXT_RENDER))return &render;
         if(!strcmp(id,CLAP_EXT_TAIL))return &tail;
         return nullptr;
      };
   }
};
const clap_plugin_factory_t factory{
 [](const clap_plugin_factory_t*){return uint32_t(std::size(programs));},
 [](const clap_plugin_factory_t*,uint32_t i)->const clap_plugin_descriptor_t*{
     return i<std::size(programs)?&programs[i].desc:nullptr;
 },
 [](const clap_plugin_factory_t*,const clap_host_t*,const char*id)->const clap_plugin_t*{
   for (auto &pg:programs) if(!strcmp(id,pg.desc.id)){
     auto* a=new(std::nothrow)Player(pg);
     return a?&a->plug:nullptr;
   }
   return nullptr;
 }};
}
extern "C" { CLAP_EXPORT extern const clap_plugin_entry_t clap_entry={
 CLAP_VERSION,
 [](const char*path){
  const auto base=std::getenv("INSTRUMENTS_DIR");
  if(base)root=fs::path(base);
  else root=fs::weakly_canonical(path).parent_path().parent_path().parent_path().parent_path()/"Instruments";
  return true;
 },
 [](){},
 [](const char*id)->const void*{return strcmp(id,CLAP_PLUGIN_FACTORY_ID)?nullptr:&factory;}
};
}
