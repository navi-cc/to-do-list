import Logger from "./logger.js"
import Render from "./render.js"


export default function controlMenu() {

    const sideBarButtons = document.querySelector('.menu > nav')
    const sideBarBtnClass = document.getElementsByClassName('sidebar-buttons')
    const homeMenu = document.querySelector('.home-btn')
    
    sideBarButtons.onmousedown = function (e) {
        
        if (e.target.classList.contains('sidebar-buttons')) {
            handleActiveMenu(e.target, e.target.dataset.projectIndex)
        }
        
    }


    const handleActiveMenu = (activeButton, projectIndex) => {   
        for (let i = 0; i < sideBarBtnClass.length; i++) {
            sideBarBtnClass[i].classList.remove('active')
        }

        makeButtonActive(activeButton)
        Render.render(projectIndex)
    }

    const loadDefault = () => {
        makeButtonActive(homeMenu)
        Render.render()
        Render.renderProjectList()
    }

    const makeButtonActive = (activeButton) => {
        activeButton.classList.add('active')
    }

    return {loadDefault}

}