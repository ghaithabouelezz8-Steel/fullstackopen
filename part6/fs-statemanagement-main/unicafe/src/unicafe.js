import { create } from "zustand"

const useUnicafeHandler=create((set,get)=>({
    stats:
{good : 0,
neutral :0,
bad : 0,
all : 0,



positive:()=>get().stats.all===0?0
:get().stats.good /get().stats.all *100,
average:()=>get().stats.all===0?0
:(get().stats.good-get().stats.bad)/get().stats.all

},
buttons:
{goodButton:()=>set(state=>({stats:{...state.stats,
    good:state.stats.good+1,
    all:state.stats.all+1}})),
neutralButton:()=>set(state=>({stats:{...state.stats,neutral:state.stats.neutral+1,
    all:state.stats.all+1}
})),
badButton: ()=>set(state=>({stats:{...state.stats,
    bad:state.stats.bad+1,
    all:state.stats.all+1}
}))},

}))

export const useUnicafeButtons=()=>useUnicafeHandler(state=>state.buttons)
export const useUnicafeStats=()=>useUnicafeHandler(state=>state.stats)




