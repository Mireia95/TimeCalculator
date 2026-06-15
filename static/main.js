import { getDataSG } from "./dataSG.js";

const displayPage = () => {
    const main = document.querySelector("main");
    const title = document.createElement("h1");
    title.innerText = "Time Calculator";

    const welcomeText = document.createElement("h2");
    welcomeText.classList.add("welcome");
    welcomeText.innerText = `Welcome Artist 🤙`
   

    const description = document.createElement("h3");
    description.innerText = "Please, indicate how many hours you spent to work on each shot today. Thank you!";

    const sectionProjects = document.createElement("section");
    sectionProjects.id = "projects";

    const form = document.createElement("form");
    form.id = "formData";

    sectionProjects.append(form)

    main.append(title);
    main.append(welcomeText, description, sectionProjects)

     //pinto los proyectos de los artistas, pasandole por prop la reponse de la peticion
    getDataSG();
   
    
}




displayPage();