import { useState, useEffect } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"


interface Props {
  darkMode:boolean
  setDarkMode:(v:boolean)=>void
}


const links = [
  {name:'Home', path:'/'},
  {name:'Services', path:'#services'},
  {name:'Portfolio', path:'#portfolio'},
  {name:'Training Academy', path:'/academy'},
  {name:'Testimonials', path:'#testimonials'},
  {name:'About', path:'#about'},
  {name:'Contact', path:'#contact'}
]


export default function Nav({darkMode,setDarkMode}:Props){


const [scrolled,setScrolled] = useState(false)
const [menuOpen,setMenuOpen] = useState(false)


const location = useLocation()
const navigate = useNavigate()



useEffect(()=>{

const handleScroll=()=>{

setScrolled(window.scrollY > 30)

}


window.addEventListener("scroll",handleScroll)


return ()=>window.removeEventListener("scroll",handleScroll)


},[])




const handleNavigation=(path:string)=>{


setMenuOpen(false)


if(path.startsWith("#")){


if(location.pathname !== "/"){

navigate("/")


setTimeout(()=>{

document.querySelector(path)
?.scrollIntoView({
behavior:"smooth"
})


},300)


}

else{


document.querySelector(path)
?.scrollIntoView({
behavior:"smooth"
})


}



}

else{


navigate(path)


window.scrollTo({
top:0,
behavior:"smooth"
})


}


}



return (

<nav

className={`
fixed top-0 left-0 right-0 z-[100]
px-6
transition-all duration-300

${scrolled
? darkMode
? "bg-[#07071A]/90 backdrop-blur-xl"
: "bg-[#F8F7FF]/90 backdrop-blur-xl"
:"bg-transparent"}

`}

>


<div

className="
max-w-[1280px]
h-[72px]
mx-auto
flex
items-center
justify-between
gap-5
"

>



{/* LOGO */}


<Link

to="/"

className="
flex
items-center
gap-3
no-underline
shrink-0
"

>


<div

className="
w-[38px]
h-[38px]
rounded-xl
bg-gradient-to-br
from-[#6D28D9]
to-[#3B82F6]
"

/>



<span

className={`
font-extrabold
text-lg

${darkMode
?'text-[#F1F0FF]'
:'#0D0D2B'}

`}

>


MARVEL

<span className="text-[#8B5CF6]">

-Tech

</span>


</span>



</Link>






{/* DESKTOP LINKS */}


<div

className="
hidden
xl:flex
items-center
gap-1
"

>


{

links.map(link=>(


<a

key={link.name}

href={link.path}

onClick={(e)=>{

e.preventDefault()

handleNavigation(link.path)

}}

className={`
px-3
py-2
text-sm
whitespace-nowrap
no-underline

${darkMode
?'text-white/80'
:'text-[#0D0D2B]/80'}

hover:opacity-70

`}


>


{link.name}


</a>


))


}


</div>








{/* ACTIONS */}


<div

className="
flex
items-center
gap-3
shrink-0
"

>



<button

onClick={()=>setDarkMode(!darkMode)}

className="
w-[38px]
h-[38px]
rounded-xl
border-none
cursor-pointer
"

>


{darkMode?"☀️":"🌙"}


</button>






<a

href="https://wa.me/2347051925253"

target="_blank"

className="
hidden
xl:block
bg-[#8B5CF6]
text-white
px-5
py-2.5
rounded-xl
text-sm
no-underline
whitespace-nowrap
"

>

Work With Us

</a>







<button

onClick={()=>setMenuOpen(!menuOpen)}

className="
xl:hidden
w-[38px]
h-[38px]
rounded-xl
border-none
cursor-pointer
text-xl
"

>


☰


</button>



</div>



</div>









{/* MOBILE MENU */}



{

menuOpen &&

<div

className={`
xl:hidden
absolute
top-[72px]
left-0
right-0
px-6
py-5
backdrop-blur-xl

${darkMode
?'bg-[#07071A]/95'
:'bg-[#F8F7FF]/95'}

`}

>


{

links.map(link=>(


<a

key={link.name}

href={link.path}

onClick={(e)=>{

e.preventDefault()

handleNavigation(link.path)

}}

className={`
block
py-3.5
no-underline
border-b
border-gray-500/20

${darkMode
?'text-[#F1F0FF]'
:'#0D0D2B'}

`}

>

{link.name}


</a>


))


}



</div>


}




</nav>


)

}