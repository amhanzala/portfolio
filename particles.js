particlesJS("particles-js", {
particles: {
number: { value: 80 },
color: { value: "#4cc9f0" },
shape: { type: "circle" },
opacity: { value: 0.5 },
size: { value: 3 },
line_linked: {
enable: true,
distance: 150,
color: "#4cc9f0",
opacity: 0.3,
width: 1
},
move: {
enable: true,
speed: 2
}
},
interactivity: {
events: {
onhover: { enable: true, mode: "repulse" }
},
modes: {
repulse: { distance: 100 }
}
}
});