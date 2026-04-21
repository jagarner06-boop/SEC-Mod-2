//proj = {name, description, image, link}
const projectsElement = document.querySelector("projects");
const projects = [
  {
    name: "BudgetBuddy",
    description: "This is a project about...",
    image: "images/car.jpeg",
    link: "budgetbuddy.html",
    date: "2026-03",
    tags: ["front"]
  },
  {
    name: "Sudoku",
    description: "This is a project about...",
    image: "images/car.jpeg",
    link: "budgetbuddy.html",
    date: "2026-04",
    tags: ["front","back"]
  },
  {
    name: "OSC Hackathon",
    description: "This is a project about...",
    image: "images/car.jpeg",
    link: "budgetbuddy.html",
    date: "2025-09",
    tags: []
  }
]
/*
<a href="budgetbuddy.html" class = "proj">
  <h2>OSC Hackathon</h2>
  <img src="images/car.jpeg"/>
  <p>This is a project about...</p>
</a>
 */
function displayProjects(projs) {
  projectsElement.replaceChildren();;
  projs.forEach(proj => {
    const projElement = document.createElement("a");
    projElement.classList.add("proj");
    projElement.href = proj.link;
    projElement.innerHTML = `
      <h2>${proj.name}</h2>
      <img src="${proj.image}"/>
      <p>${proj.description}</p>
    `;
    projectsElement.appendChild(projElement);
  });
};

function tag(tagName){
  ps = [];
  projects.forEach(p => {
    p.tags.forEach(t => {
      if(t===tagName){
        ps.push(p);
      }
    });
  });
  return ps;
};

function rank(prop,asc){
  //asc=True False => des
  ps = null;
  if (asc) {
    return [...projects].sort((a, b) => a[prop].localeCompare(b[prop])); // ascending
  } else {
    return [...projects].sort((a, b) => b[prop].localeCompare(a[prop])); // descending
  }
  return ps;
};

displayProjects(projects);

document.querySelector('.filter').addEventListener('change', function(){
  p = null;
  if(this.value==="front"){
    p = tag("front");
  }else if(this.value==="back"){
    p = tag("back");
  }else if(this.value==="recent"){
    p = rank("date",true)
  }else if(this.value==="oldest"){
    p = rank("date",false)
  }else if(this.value==="feature"){
    p = projects
  }
  displayProjects(p);
});