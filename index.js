const containerEl = document.querySelector(".container");
// we need to add an event listener to the window so we can get all the information of the mouse
// addEventListener have two parameters the first one is the event and the second one is the function that will be triggered
window.addEventListener("mousemove", (event)=> {
    containerEl.innerHTML = `
        <div class="mouse-event">
            ${event.clientX}
            <h4>Mouse X Position(px)</h4>
        </div>
        <div class="mouse-event">
            ${event.clientY}
            <h4>Mouse Y Position(px)</h4>
        </div>
    `
})