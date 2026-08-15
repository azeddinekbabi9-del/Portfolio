/* ================================
   ELEMENTS
================================ */

const header =
    document.getElementById("header");


const menuButton =
    document.getElementById("menuButton");


const navLinks =
    document.getElementById("navLinks");


const navItems =
    document.querySelectorAll(".nav-link");


const sections =
    document.querySelectorAll("section[id]");


const revealElements =
    document.querySelectorAll(".reveal");


const mouseLight =
    document.getElementById("mouseLight");


const photoWrapper =
    document.getElementById("photoWrapper");


const logoChanging =
    document.getElementById("logoChanging");


/* ================================
   YEAR
================================ */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* ================================
   AZEDDINE / KBABI
   EVERY 3 SECONDS
================================ */

const logoNames = [
    "AZEDDINE",
    "KBABI"
];


let logoIndex = 0;


function switchLogoName() {

    if (!logoChanging) {
        return;
    }


    /* خروج الاسم */

    logoChanging.classList.remove(
        "logo-in"
    );


    logoChanging.classList.add(
        "logo-out"
    );


    setTimeout(() => {


        logoIndex =
            (logoIndex + 1)
            %
            logoNames.length;


        logoChanging.textContent =
            logoNames[logoIndex];


        logoChanging.classList.remove(
            "logo-out"
        );


        /*
        Force browser to restart
        animation
        */

        void logoChanging.offsetWidth;


        logoChanging.classList.add(
            "logo-in"
        );


        setTimeout(() => {

            logoChanging.classList.remove(
                "logo-in"
            );

        }, 580);


    }, 450);

}


setInterval(
    switchLogoName,
    3000
);


/* ================================
   HEADER SCROLL
================================ */

window.addEventListener(
    "scroll",
    () => {

        header.classList.toggle(
            "scrolled",
            window.scrollY > 25
        );

    }
);


/* ================================
   MOBILE MENU
================================ */

menuButton.addEventListener(
    "click",
    () => {

        navLinks.classList.toggle(
            "open"
        );


        document.body.classList.toggle(
            "menu-open"
        );

    }
);


navItems.forEach(
    item => {

        item.addEventListener(
            "click",
            () => {

                navLinks.classList.remove(
                    "open"
                );


                document.body.classList.remove(
                    "menu-open"
                );

            }
        );

    }
);


/* ================================
   REVEAL
================================ */

const revealObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "visible"
                        );

                    }

                }
            );

        },

        {
            threshold: .12
        }

    );


revealElements.forEach(
    element => {

        revealObserver.observe(
            element
        );

    }
);


/* ================================
   ACTIVE NAV
================================ */

const sectionObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(
                entry => {

                    if (
                        !entry.isIntersecting
                    ) {
                        return;
                    }


                    navItems.forEach(
                        link => {

                            link.classList.remove(
                                "active"
                            );

                        }
                    );


                    const activeLink =
                        document.querySelector(

                            `.nav-link[href="#${entry.target.id}"]`

                        );


                    if (activeLink) {

                        activeLink.classList.add(
                            "active"
                        );

                    }

                }
            );

        },

        {
            rootMargin:
                "-42% 0px -50% 0px"
        }

    );


sections.forEach(
    section => {

        sectionObserver.observe(
            section
        );

    }
);


/* ================================
   MOUSE LIGHT
================================ */

window.addEventListener(
    "mousemove",
    event => {

        if (
            window.innerWidth < 900
        ) {
            return;
        }


        mouseLight.style.left =
            event.clientX + "px";


        mouseLight.style.top =
            event.clientY + "px";

    }
);


/* ================================
   PHOTO 3D
================================ */

if (photoWrapper) {

    photoWrapper.addEventListener(
        "mousemove",
        event => {

            if (
                window.innerWidth < 950
            ) {
                return;
            }


            const rect =
                photoWrapper.getBoundingClientRect();


            const x =
                event.clientX
                -
                rect.left;


            const y =
                event.clientY
                -
                rect.top;


            const rotateY =
                (
                    x
                    /
                    rect.width
                    -
                    .5
                )
                *
                7;


            const rotateX =
                (
                    y
                    /
                    rect.height
                    -
                    .5
                )
                *
                -7;


            photoWrapper.style.transform =
                `
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                `;

        }
    );


    photoWrapper.addEventListener(
        "mouseleave",
        () => {

            photoWrapper.style.transform =
                "rotateX(0deg) rotateY(0deg)";

        }
    );

}


/* ================================
   PARTICLE BACKGROUND
================================ */

const canvas =
    document.getElementById(
        "backgroundCanvas"
    );


const ctx =
    canvas.getContext("2d");


let particles = [];


let screenWidth;

let screenHeight;


/* Resize Canvas */

function resizeCanvas() {

    screenWidth =
        window.innerWidth;


    screenHeight =
        window.innerHeight;


    const ratio =
        Math.min(
            window.devicePixelRatio || 1,
            2
        );


    canvas.width =
        screenWidth
        *
        ratio;


    canvas.height =
        screenHeight
        *
        ratio;


    canvas.style.width =
        screenWidth
        +
        "px";


    canvas.style.height =
        screenHeight
        +
        "px";


    ctx.setTransform(
        ratio,
        0,
        0,
        ratio,
        0,
        0
    );


    createParticles();

}


/* Create Particles */

function createParticles() {

    particles = [];


    const amount =
        window.innerWidth < 650
        ?
        18
        :
        45;


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        particles.push({

            x:
                Math.random()
                *
                screenWidth,

            y:
                Math.random()
                *
                screenHeight,

            radius:
                Math.random()
                *
                1.1
                +
                .25,

            speedX:
                (
                    Math.random()
                    -
                    .5
                )
                *
                .15,

            speedY:
                (
                    Math.random()
                    -
                    .5
                )
                *
                .15,

            opacity:
                Math.random()
                *
                .24
                +
                .05

        });

    }

}


/* Animate particles */

function animateParticles() {

    ctx.clearRect(
        0,
        0,
        screenWidth,
        screenHeight
    );


    particles.forEach(
        (particle, index) => {


            particle.x +=
                particle.speedX;


            particle.y +=
                particle.speedY;


            /* Bounce X */

            if (
                particle.x < 0
                ||
                particle.x > screenWidth
            ) {

                particle.speedX *= -1;

            }


            /* Bounce Y */

            if (
                particle.y < 0
                ||
                particle.y > screenHeight
            ) {

                particle.speedY *= -1;

            }


            /* Particle */

            ctx.beginPath();


            ctx.arc(
                particle.x,
                particle.y,
                particle.radius,
                0,
                Math.PI * 2
            );


            ctx.fillStyle =
                `rgba(
                    255,
                    45,
                    45,
                    ${particle.opacity}
                )`;


            ctx.fill();


            /* Connection lines */

            for (
                let j = index + 1;
                j < particles.length;
                j++
            ) {

                const other =
                    particles[j];


                const dx =
                    particle.x
                    -
                    other.x;


                const dy =
                    particle.y
                    -
                    other.y;


                const distance =
                    Math.sqrt(
                        dx * dx
                        +
                        dy * dy
                    );


                if (
                    distance < 110
                ) {

                    const lineOpacity =
                        (
                            1
                            -
                            distance / 110
                        )
                        *
                        .04;


                    ctx.beginPath();


                    ctx.moveTo(
                        particle.x,
                        particle.y
                    );


                    ctx.lineTo(
                        other.x,
                        other.y
                    );


                    ctx.strokeStyle =
                        `rgba(
                            255,
                            45,
                            45,
                            ${lineOpacity}
                        )`;


                    ctx.lineWidth =
                        .5;


                    ctx.stroke();

                }

            }

        }
    );


    requestAnimationFrame(
        animateParticles
    );

}


/* Start */

resizeCanvas();

animateParticles();


window.addEventListener(
    "resize",
    resizeCanvas
);