// Image Data (repeat for infinite scroll)
const allImages = [
  {title:"Nature 1",src:"https://picsum.photos/id/1015/600/800",category:"Nature"},
  {title:"City 1",src:"https://picsum.photos/id/1011/600/800",category:"City"},
  {title:"Nature 2",src:"https://picsum.photos/id/1016/600/800",category:"Nature"},
  {title:"City 2",src:"https://picsum.photos/id/1020/600/800",category:"City"},
  {title:"Nature 3",src:"https://picsum.photos/id/1018/600/800",category:"Nature"},
  {title:"City 3",src:"https://picsum.photos/id/1024/600/800",category:"City"},
  {title:"Mountain",src:"https://picsum.photos/id/1003/600/800",category:"Mountain"},
  {title:"Beach",src:"https://picsum.photos/id/1025/600/800",category:"Beach"},
  {title:"Nature 4",src:"https://picsum.photos/id/1027/600/800",category:"Nature"},
  {title:"City 4",src:"https://picsum.photos/id/1031/600/800",category:"City"},
  {title:"Beach 2",src:"https://picsum.photos/id/1035/600/800",category:"Beach"},
];

let loadIndex=0,loadAmount=4,activeCategory="all";
const gallery=document.getElementById("gallery");
const searchInput=document.getElementById("search");
const loader=document.getElementById("loader");

const lightbox=document.getElementById("lightbox");
const lightboxImg=document.querySelector(".lightbox-img");
const lightboxTitle=document.querySelector(".lightbox-title");
const closeBtn=document.querySelector(".lightbox .close");
const prevBtn=document.querySelector(".lightbox .prev");
const nextBtn=document.querySelector(".lightbox .next");

let currentLightIndex=0;

// Display images
function displayImages(imagesArray,reset=false){
  if(reset) gallery.innerHTML="";
  imagesArray.forEach((img,i)=>{
    const div=document.createElement("div");
    div.className="gallery-item show";
    div.innerHTML=`
      <img src="${img.src}" alt="${img.title}">
      <div class="overlay">
        <p>${img.title}</p>
        <button class="like-btn">&#10084;</button>
      </div>
    `;
    gallery.appendChild(div);

    // Lightbox click
    div.querySelector("img").addEventListener("click",()=>{
      lightbox.style.display="flex";
      lightboxImg.src=img.src;
      lightboxTitle.textContent=img.title;
      currentLightIndex=allImages.indexOf(img);
    });

    // Like button
    const likeBtn=div.querySelector(".like-btn");
    likeBtn.addEventListener("click",(e)=>{
      e.stopPropagation();
      likeBtn.classList.toggle("liked");
    });
  });
}

// Load more images (Infinite Scroll)
function loadMore(){
  let filtered=allImages.filter(img=>activeCategory==="all"||img.category===activeCategory);
  filtered=filtered.filter(img=>img.title.toLowerCase().includes(searchInput.value.toLowerCase()));
  if(loadIndex>=filtered.length) return;
  loader.style.display="block";
  setTimeout(()=>{
    const next=filtered.slice(loadIndex,loadIndex+loadAmount);
    displayImages(next);
    loadIndex+=loadAmount;
    loader.style.display="none";
  },300);
}

// Initial load
loadMore();

// Infinite Scroll
window.addEventListener("scroll",()=>{
  if(window.innerHeight + window.scrollY >= document.body.offsetHeight - 50){
    loadMore();
  }
});

// Search
searchInput.addEventListener("input",()=>{
  loadIndex=0;
  displayImages([],true);
  loadMore();
});

// Category filter
document.querySelectorAll(".category-btn").forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.querySelectorAll(".category-btn").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory=btn.dataset.category;
    loadIndex=0;
    displayImages([],true);
    loadMore();
  });
});

// Lightbox close
closeBtn.addEventListener("click",()=>{lightbox.style.display="none";});
lightbox.addEventListener("click",(e)=>{if(e.target===lightbox) lightbox.style.display="none";});

// Lightbox navigation
prevBtn.addEventListener("click",()=>{
  currentLightIndex=(currentLightIndex-1+allImages.length)%allImages.length;
  lightboxImg.src=allImages[currentLightIndex].src;
  lightboxTitle.textContent=allImages[currentLightIndex].title;
});
nextBtn.addEventListener("click",()=>{
  currentLightIndex=(currentLightIndex+1)%allImages.length;
  lightboxImg.src=allImages[currentLightIndex].src;
  lightboxTitle.textContent=allImages[currentLightIndex].title;
});