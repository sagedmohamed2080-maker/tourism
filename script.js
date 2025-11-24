const images=[
"https://www.presidency.eg/media/93693/%D8%A7%D9%84%D8%B3%D9%8A%D8%A7%D8%AD%D8%A9-%D9%81%D9%8A-%D9%85%D8%B5%D8%B1-%D8%B9%D8%B1%D8%A8%D9%8A-jpg.jpg",
"https://www.presidency.eg/media/93235/de4fd8750631855c41f78f98dd6jpg.jpg",
"https://www.presidency.eg/media/93241/4e124e748140975c3b6b1b24f5bjpg.jpg",
"https://www.presidency.eg/media/93237/2de56a750631855c41f78f9d359jpg.jpg"
];
let i=0;
const slide=document.getElementById("slide");
slide.src=images[i];
setInterval(()=>{
    i++;
    if(i>=images.length){
     i=0;
    }
    slide.src=images[i];
},3000);