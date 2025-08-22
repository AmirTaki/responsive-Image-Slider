const sliderTabs = document.querySelectorAll(".slider-tab")
const sliderIndicator = document.querySelectorAll(".slider-indicator")

console.log(sliderIndicator)

const swiper = new Swiper('.slider-conatiner', {
    effect: "fade",
    speed:1300,
    // autoplay :{delay: 4000}
});

sliderTabs.forEach((tab, index)=> {
    tab.addEventListener("click", ()=> {
        swiper.slideTo(index);
        updatePagination(tab, index);
    }) 
})

const updatePagination =  (tab, index) => {
    
}