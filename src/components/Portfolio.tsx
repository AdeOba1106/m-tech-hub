import { useState } from 'react'
import havilahImg from "../assets/havilah-food-store.jpg"
import bobbyImg from "../assets/bobby-techhub.jpg"
import hopeImg from "../assets/hope-you-know.jpg"
import zionImg from "../assets/Zion.jpg"
import energyImg from "../assets/fresh-energy.jpg"
import defenseImg from "../assets/IT-Defense.jpg"
import { Link } from "react-router-dom";


interface Props { 
  darkMode:boolean 
}


const categories = [
'All',
'Branding',
'Social Media',
'Flyer & Poster Design',
'Print',
'Logo'
]


const projects = [

{
id:1,
title:'Havilah Food Store',
category:'Flyer & Poster Design',
tags:['Identity','Packaging'],
img:havilahImg,
color:'#8B5CF6',
desc:'A food Delivery Brand, Focused on comfortability and affordability'
},

{
id:2,
title:'Bobby Tech Hub',
category:'Social Media',
tags:['Web App','SaaS'],
img:bobbyImg,
color:'#3B82F6',
desc:'Analytics dashboard redesign improving UX for daily users.'
},

{
id:3,
title:'Harvest Organics Identity',
category:'Branding',
tags:['Branding','Brand Mark'],
img:hopeImg,
color:'#10B981',
desc:'Minimalist mark capturing natural authenticity for a Graphic Design Brand'
},

{
id:4,
title:'World Of Light Printing Services',
category:'Print',
tags:['Poster','Event'],
img:defenseImg,
color:'#EC4899',
desc:'Festival identity system spanning posters and digital banners.'
},

{
id:5,
title:'Nexus Capital Social Suite',
category:'Social Media',
tags:['Instagram','LinkedIn'],
img:energyImg,
color:'#D4AF37',
desc:'Content library and template system for a fintech firm.'
},

{
id:6,
title:'Elevation Word and Worship Festival',
category:'Branding',
tags:['Identity','Collateral'],
img:zionImg,
color:'#6D28D9',
desc:'A commanding visual for a believers assembly.'
}

]



export default function Portfolio({darkMode}:Props){


const [active,setActive]=useState('All')

const [hovered,setHovered]=useState<number|null>(null)


const filtered =
active==='All'
? projects
: projects.filter(p=>p.category===active)



const muted = darkMode
?'rgba(241,240,255,.55)'
:'rgba(13,13,43,.55)'



return(


<section 
id="portfolio"
className="portfolio"
>


<div className="portfolio-container">



{/* HEADER */}

<div className="portfolio-header">


<div className="section-label">

<span></span>

Our Work

</div>



<h2>

Featured <span>Portfolio</span>

</h2>



<p>

A selection of projects where creative vision met strategic thinking.

</p>



</div>





{/* FILTER */}

<div className="filters">


{
categories.map(cat=>(

<button

key={cat}

onClick={()=>setActive(cat)}

className={active===cat?'active':''}

>

{cat}

</button>

))

}


</div>






{/* GRID */}


<div className="portfolio-grid">


{

filtered.map(project=>(


<div

key={project.id}

className="project-card"

onMouseEnter={()=>setHovered(project.id)}

onMouseLeave={()=>setHovered(null)}

>


<div className="image-wrapper">


<img

src={project.img}

alt={project.title}

/>



<div

className="overlay"

style={{

background:`linear-gradient(to top,${project.color}CC,transparent)`,

opacity:hovered===project.id?1:0

}}

>


<span>

View Case Study →

</span>


</div>


</div>






<div className="project-info">


<div className="tags">


{

project.tags.map(tag=>(

<span key={tag}>

{tag}

</span>

))

}


</div>



<h3>

{project.title}

</h3>



<p>

{project.desc}

</p>



</div>



</div>


))

}


</div>




<div className="cta-wrapper">


<Link 
  to="/projects"
  className="btn-secondary"
>
  View All Projects →
</Link>

</div>



</div>




<style>{`


.portfolio{

padding:100px 24px;

position:relative;

}



.portfolio-container{

max-width:1280px;

margin:auto;

}



.portfolio-header{

text-align:center;

margin-bottom:50px;

}



.section-label{

display:flex;

justify-content:center;

align-items:center;

gap:8px;

font-size:13px;

color:${muted};

}



.section-label span{

width:6px;

height:6px;

background:#D4AF37;

border-radius:50%;

}



h2{

font-size:clamp(34px,4vw,56px);

font-weight:800;

letter-spacing:-1.5px;

color:${darkMode?'#F1F0FF':'#0D0D2B'};

margin:20px 0;

}



h2 span{

background:linear-gradient(90deg,#6D28D9,#3B82F6);

-webkit-background-clip:text;

color:transparent;

}



.portfolio-header p{

max-width:480px;

margin:auto;

font-size:17px;

line-height:1.7;

color:${muted};

}




.filters{

display:flex;

justify-content:center;

gap:10px;

flex-wrap:wrap;

margin-bottom:45px;

}



.filters button{

padding:9px 20px;

border-radius:100px;

border:1px solid ${darkMode?'rgba(255,255,255,.1)':'rgba(109,40,217,.15)'};

background:${darkMode?'rgba(255,255,255,.05)':'white'};

color:${muted};

cursor:pointer;

}



.filters button.active{

background:#8B5CF6;

color:white;

border-color:#8B5CF6;

}




.portfolio-grid{

display:grid;

grid-template-columns:repeat(3,1fr);

gap:22px;

}




.project-card{

overflow:hidden;

border-radius:20px;

background:${darkMode?'rgba(13,13,43,.95)':'white'};

border:1px solid ${darkMode?'rgba(255,255,255,.08)':'rgba(109,40,217,.1)'};

transition:.35s;

}



.project-card:hover{

transform:translateY(-6px);

}





.image-wrapper{

position:relative;

overflow:hidden;

}



.image-wrapper img{

width:100%;

height:280px;

display:block;

object-fit:cover;

transition:.5s;

}



.project-card:hover img{

transform:scale(1.05);

}




.overlay{

position:absolute;

inset:0;

display:flex;

align-items:flex-end;

padding:20px;

transition:.35s;

}



.overlay span{

background:rgba(255,255,255,.2);

color:white;

padding:8px 14px;

border-radius:8px;

font-size:13px;

backdrop-filter:blur(8px);

}




.project-info{

padding:20px;

}



.tags{

display:flex;

gap:6px;

flex-wrap:wrap;

margin-bottom:12px;

}



.tags span{

font-size:11px;

padding:4px 10px;

border-radius:100px;

background:rgba(139,92,246,.12);

color:#8B5CF6;

}



.project-info h3{

font-size:17px;

color:${darkMode?'#F1F0FF':'#0D0D2B'};

margin-bottom:8px;

}



.project-info p{

font-size:13px;

line-height:1.5;

color:${muted};

}




.cta-wrapper{

text-align:center;

margin-top:50px;

}




@media(max-width:1000px){


.portfolio-grid{

grid-template-columns:repeat(2,1fr);

}


}




@media(max-width:600px){


.portfolio{

padding:70px 16px;

}



.portfolio-grid{

grid-template-columns:1fr;

}



.image-wrapper img{

height:230px;

}



.filters button{

padding:8px 14px;

font-size:12px;

}



.overlay{

display:none;

}



}


@media(max-width:380px){


.image-wrapper img{

height:210px;

}


}


`}</style>



</section>


)

}