const sliderTabs = document.querySelectorAll(".slider-tab")
const sliderIndicator = document.querySelector(".slider-indicator")



const swiper = new Swiper('.slider-conatiner', {
    effect: "fade",
    speed:1300,
    // autoplay :{delay: 4000}
    on: {
        slideChange : () => {
            const currentTabIndex = [...sliderTabs].indexOf(sliderTabs[swiper.activeIndex])
        }
    }
});

sliderTabs.forEach((tab, index)=> {
    tab.addEventListener("click", ()=> {
        swiper.slideTo(index);
        updatePagination(tab, index);
    }) 
})

const updatePagination =  (tab, index) => {
    sliderIndicator.style.transform = `translateX(${tab.offsetLeft - 20}px)`;
    sliderIndicator.style.width = `${tab.getBoundingClientRect().width}px`
}

updatePagination(sliderTabs[0], 0)

window.addEventListener("resize", () => updatePagination(sliderTabs[swiper.activeIndex], 0));

