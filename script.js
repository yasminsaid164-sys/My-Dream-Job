let jobs = [
  {
    name: "I want to be a doctor.",
    desc: "A doctor helps sick people."
  },
  {
    name: "I want to be a web developer.",
    desc: "A web developer makes websites."
  },
  {
    name: "I want to be an engineer.",
    desc: "An engineer builds useful things."
  }
];

let index = 0;

function changeJob() {
  index++;

  if (index === jobs.length) {
    index = 0;
  }

  document.getElementById("job").innerHTML = jobs[index].name;
  document.getElementById("desc").innerHTML = jobs[index].desc;
}
