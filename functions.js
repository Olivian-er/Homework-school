const modal = document.getElementById("modal");
const closeBtn = document.getElementById("closeModal");
const buttons = document.querySelectorAll(".img-btn");

/* ===== DATA POR MODAL ===== */
const modalData = {
  antigua: {
    title: "Edad Antigua",
    scientific: {
      text2: "El principio de Arquímedes. <br> Formulado en el siglo III a.C., revolucionó la comprensión de la física y la ingeniería. <br> Según la leyenda, Arquímedes descubrió este principio mientras se bañaba, lo que le llevó a exclamar '¡Eureka!'. <br><br> El principio establece que un cuerpo sumergido sumergido en un fluido experimenta una fuerza de empuje hacia arriba igual al peso del fluido desplazado por el cuerpo. <br> El artífice de este pricipio fue Arquímedes de Siracusa (ca. 287 a. C. - ca. 212 a. C.), un matemático, físico, ingeniero, inventor(reconocido por armas de asedio y el tornillo que lleva su nombre) y astrónomo griego. <br> Los beneficios de este principio incluyen: <br><br> <ul><li>Diseño de barcos y submarinos</li> <li>Medición de densidades y volúmenes</li> <li>Aplicaciones en ingeniería hidráulica</li><li>Ingienería civil e irrigación</li></ul>",
      img: "https://imgs.search.brave.com/fwC6TXGETG-qHeVrTBdLZsRW9XbvEWOnn9oLFnskcrA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzk1LzAx/LzY2Lzk1MDE2Njcz/Nzc2N2I3Yzk2ZDFi/NDljODgxOGI4NTEy/LmpwZw"
    },
    tech: {
      text2: "Metalurgía de hierro. <br> La metalurgía del hierro es el campo de la ciencia que estudia el comportamiento físico y químico del hierro y sus aleaciones. <br> El metodo de la antigua metalurgía fundía el hierro en un horno de cuba, lo que formaba una masa esponjosa llamada 'bloom', que luego se martillaba para eliminar las impurezas y formar barras de hierro forjado. <br><br> La pregunta de quien fue el creador es compleja, la evidencia aqueológica sugiere que se desarrolló de manera independiente en varias regiones, incluyendo Anatolia, el subcontinente indio y África subsahariana. <br> Probablemente el proposito era encontrar unmaterial más fuerte y duradero que el bronce. <br> Y cuando lo encontraron, trajo consigo los siguientes beneficios: <br><br> <ul><li>Superioridad tegnológica y mlitar</li> <li>Revolución agrícola y económica</li> <li>Desarrollo de la infraestructura y arte</li></ul>",
      img: "https://imgs.search.brave.com/5tEIfLfBRnEJx_CjP1fdV7a765GI_q4LLu38k8w7i1U/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ibG9n/Z2VyLmdvb2dsZXVz/ZXJjb250ZW50LmNv/bS9pbWcvYi9SMjl2/WjJ4bC9BVnZYc0Vn/TFZtVjFCRjR4MHln/dDFoNkZ0VUdsY3Fy/eldtMy0wOWRYTWd1/bkFEOXdoemtOS0g1/XzUtT1BOQ21RVGNK/WEVLcmFDOTNmMWw0/WFBUYmFiSzZuX3B0/RE5idmJTd1VJallD/ZzQ5OExXWm81Mlpr/cHdTRXpPSE5YR2ds/Q19VSjA3ZmN6eGRL/QlFCSHlqQ0kvczE2/MDAvdmlkYStlbits/YStlZGFkK2RlK2xv/cyttZXRhbGVzLmpw/Zw"
    },
    use1: "Entre los usos más destacados de la metalurgía de hierro se encuentran:<br><ul><li>Construcción</li><li>Transporte</li><li>Industria y maquinaria</li><li>Hogar y diseño</li></ul><br><br> Y las aplicaciones más comunes del principio de Arquímedes incluyen: <br><ul><li>Navegación</li><li>Aeronáutica</li><li>Densímetros</li><li>Flotadores de las cajas de inodores</li></ul>",
    use2: "Ambos avances representan un pilar para mi comunidad y el mundo, la principal importancia de la metalurgía de hierro radica en todo lo que se puede construir con este material, desde edificios hasta herramientas y vehículos. <br> El principio de Arquímedes es fundamental se puede ver aplicado en las trajineras, embarcaciones de atracción turística en Xochimilco."
  },
  media: {
    title: "Edad Media",
    scientific: {
      text2: "La fundación de las universidades medievales.<br>Las universidades medievales florecioeron en Europa a partir del siglor XI, escencialmente eran gremios o corporaciones de maestros y estudiantes.<br>Como creadores debemos tener en cuenta a la Iglesia Católica, los reyes y emperadores y a los maestros y estudiantes. Tanto la iglesia como los reyes y emperadores, vieron en las universidades, una forma de fortalecerse.<br><br>El proposito más fundametnal de estas universidades fue formar profesionales altamente cualificados. Pero también sirvieron como centros de investigación y avance científico.<br>Estas universidades representaron un hito para la historia de la cultura y ciencia occidental.",
      img: "https://imgs.search.brave.com/RRP_T7bUn0QNifWSGzvk46kSobe03Xrqx9_qP-zwOvE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jb250/ZW50LWhpc3Rvcmlh/Lm5hdGlvbmFsZ2Vv/Z3JhcGhpYy5jb20u/ZXMvbWVkaW8vMjAy/My8wOC8yOC9tZWV0/aW5nLW9mLWRvY3Rv/cnMtYXQtdGhlLXVu/aXZlcnNpdHktb2Yt/cGFyaXNfZWZjOTIx/ZDhfMjMwODI4MTIx/NDM0XzgwMHgxMjYw/LmpwZw"
    },
    tech: {
      text2: "El reloj mecánico.<br>El reloj mecánico fue inventado en la Europa medieval, alrededor del siglo XIII. Aunque no se puede atribuir a un solo inventor, se cree que los primeros relojes mecánicos fueron desarrollados por monjes y artesanos en monasterios y ciudades europeas.<br><br>El proposito principal de estos relojes era regular las actividades diarias, especialmente las oraciones en los monasterios. Con el tiempo, los relojes mecánicos se convirtieron en símbolos de prestigio y poder en las ciudades europeas.<br>Los beneficios de los relojes mecánicos incluyen: <br><br><ul><li>Medición precisa del tiempo</li><li>Coordinación de actividades sociales y económicas</li><li>Desarrollo de la ciencia y la tecnología</li></ul>",
      img: "https://imgs.search.brave.com/tyY0VESGqNMl7n2POPr7GIyo1umMMAgeTUV6hFywpZI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9paGlz/dG9yaWFydGUuY29t/L3dwLWNvbnRlbnQv/dXBsb2Fkcy8yMDIx/LzA3L09yaWdlbi1k/ZWwtcmVsb2ouanBn"
    },
    use1: "Los usos má destacados en la actualidad de las universidades medievales, son sus legados:<br><ul><li>La idea de la universidad como una comunidad de maestros y estudiantes</li><li>El método escolástico, que busca reconciliar la fe en la razón a través del debate</li><li>Estructura y organización</li></ul><br><br>Los relojes mecánicos, actualmente representan estatus y moda, pero siguen teniendo los beneficios de cualquier reloj:<br><ul><li>Coordinación social y económica</li><li>En un principo marcaron un tiempor real sin dependencia de factores naturales como el sol</li><li>Establecimiento de horarios y rutinas diarias</li></ul>",
    use2: "La importancia de las universidades es más que obvia, pero es importante recalcar que forman profesionales capacitados, son un foco de cultura y debate. <br> Los relojes mecánicos, aunque fueron reemplazados por relojes digitales y dispositivos electrónicos, siguen siendo un símbolo de precisión y artesanía."
  },
  moderna: {
    title: "Edad Moderna",
    scientific: {
      text2: "Anatomía moderna.<br>Vio la luz en el renacimiento es definida por su enfoque empírico y rechazo a la ciega aceptación de os textos antiguos. <br>El creador más reconocido de este avance es Andreas Vesalio (1514-1564), un anatomista y médico flamenco, considerado el padre de la anatomía moderna.<br><br>El proposito de Vesalio era corregir los errores en los textos anatómicos existentes y proporcionar una comprensión más precisa del cuerpo humano a través de la observación directa y la disección.<br>Los beneficios de la anatomía moderna incluyen: <br><br><ul><li>Mejora en la educación médica</li><li>Avances en cirugía y tratamientos médicos</li><li>Fundamentos para la biología y fisiología modernas</li></ul>",
      img: "https://imgs.search.brave.com/ekGILTFMUguaMoVlF8w6yvgEKDJUP-j6d4qgvVnoDKE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jaWVu/Y2lhLnVuYW0ubXgv/dXBsb2Fkcy90ZXh0/b3MvYXJfYW5kcmVh/c192ZXNhbGlvXzAx/XzEyMDkyMDE5Lmpw/Zw"
    },
    tech: {
      text2: "El pararrayos. <br>Inventado por Benjamin Franklin en 1752, el pararrayos es un dispositivo diseñado para proteger estructuras y personas de los efectos destructivos de los rayos. Benjamín comprobó el funcionamiento del pararrayos con un experimento, volando un cometa con una punta metalica y una llave metalica atada al extremo del hiló de seda, y cuando el hiló se humedeció la electricidad de la tormenta paso a través hasta llegar a la llave<br><br>El proposito del pararrayos es atraer el rayo hacia sí mismo y conducir la corriente eléctrica de manera segura hacia el suelo, evitando daños a la estructura protegida.<br>Los beneficios del pararrayos incluyen: <br><br><ul><li>Protección de edificios y estructuras</li><li>Prevención de incendios</li><li>Seguridad para las personas</li></ul>",
      img: "https://imgs.search.brave.com/bRWLiBC5KeRFM3gp3dTX0gW-ATTCIqPHz-P3rSvoxds/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/YXJlYXRlY25vbG9n/aWEuY29tL2VsZWN0/cmljaWRhZC9pbWFn/ZW5lcy9wYXJhcnJh/eW9zLWNhc2Vyby5q/cGc"
    },
    use1: "La anatomía moderna se convirtio en un pilar para la medicina actual, sus usos más destacados incluyen:<br><ul><li>Educación médica</li><li>Cirugía y tratamientos médicos</li><li>Investigación biomédica</li></ul><br><br>El pararrayos sigue siendo un componente esencial de la seguridad moderna, sus usos más destacados incluyen:<br><ul><li>Protección de edificios y estructuras</li><li>Seguridad en infraestructuras críticas</li><li>Protección de personas en áreas abiertas</li></ul>",
    use2: "La importancia para mi comunidad de la anatomía moderna radica en que ha permitido avances médicos que salvan vidas y mejoran la calidad de vida, a través de, por ejemplo, diagnósticos más precisos, mejores cirugías y tratamientos. <br> El pararrayos es crucial para proteger nuestras casas y edificios, especialmente en áreas propensas a tormentas eléctricas, salvando vidas y propiedades."
  },
  contemporanea: {
    title: "Edad Contemporánea",
    scientific: {
      text2: "El desciframiento del genoma humano. <br>Es la culminación del PGH(Proyecto Genoma Humano). Una investigación colosal, que en escencia buscaba determinar la secuencia completa del ADN humano y mapear todos los genes del genoma humano. <br>El proyecto fue iniciado en 1990 y se completó en 2003, involucrando a científicos de todo el mundo. <br><br>El proposito del PGH era proporcionar una base para comprender la biología humana, las enfermedades genéticas y desarrollar nuevas terapias médicas.<br>Los beneficios del desciframiento del genoma humano incluyen: <br><br><ul><li>Avances en la medicina personalizada</li><li>Mejora en el diagnóstico y tratamiento de enfermedades genéticas</li><li>Comprensión más profunda de la biología humana</li></ul>",
      img: "https://imgs.search.brave.com/Ofg0oA5jv-LebjEsDSI3emZuQmS9ks3dtS2YNOq2_Ac/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvNDk4/MTg4MzE4L2VzL2Zv/dG8vc2VjdWVuY2lh/LWRlLWFkbi5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9Tkp1/VXVrSFAta040S2hi/YWNGOXZiWURpVXQ2/YWYtSzBFN3BTQXZa/eGhlVT0"
    },
    tech: {
      text2: "Microchips.<br>Se pueden entender como un conjunto de circuitos electrónicos miniaturizados sobre una pequeña pastilla de material semiconductor, generalmente silicio. <br>El primer microchip fue desarrollado en 1958 por Jack Kilby de Texas Instruments y Robert Noyce de Fairchild Semiconductor de manera independiente.<br><br>El proposito del microchip era miniaturizar los circuitos electrónicos para mejorar la eficiencia y reducir costos. <br>Los beneficios de los microchips incluyen: <br><br><ul><li>Miniaturización de dispositivos electrónicos</li><li>Mejora en el rendimiento y eficiencia energética</li><li>Reducción de costos de producción</li></ul>",
      img: "https://imgs.search.brave.com/_kDpNDErECsofkP9v8oM1KvEaPTBDdtq46vCPiDUVL0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/Zm90b3MtcHJlbWl1/bS90YWJsZXJvcy1j/b21wdXRhZG9yYS1t/aWNyb2NoaXBzLWNs/b3NldXAtYmFqYS1w/cm9mdW5kaWRhZC1j/YW1wb18xMjUzNzQt/MTcxMi5qcGc_c2Vt/dD1haXNfaHlicmlk/Jnc9NzQwJnE9ODA"
    },
    use1: "El principal uso actual del desciframiento del genoma humano es en la medicina personalizada, permitiendo tratamientos adaptados a la genética individual. <br>Además, se utiliza en el diagnóstico de enfermedades genéticas, investigación biomédica y desarrollo de terapias génicas.<br><br>Los microchips son fundamentales en la tecnología moderna, siendo utilizados en una amplia gama de dispositivos electrónicos como computadoras, teléfonos inteligentes, electrodomésticos y sistemas de comunicación.<br>También son esenciales en la industria automotriz, médica y aeroespacial.",
    use2: "La mayor importancia que tienen para mi comunidad estos dos avances radica en la mejora de la salud y calidad de vida. <br>El desciframiento del genoma humano ha abierto nuevas posibilidades para tratar enfermedades genéticas y personalizar tratamientos médicos. <br>Los microchips han revolucionado la tecnología, facilitando el acceso a la información, mejorando la comunicación y permitiendo avances en diversas industrias que impactan nuestra vida diaria."
  }
};

/* ===== ASIGNACIÓN DE CONTENIDO ===== */
function loadModalContent(data) {
  document.getElementById("modal-title").textContent = data.title;

  document.getElementById("scientific-text-2").innerHTML = data.scientific.text2;
  document.getElementById("scientific-img").src = data.scientific.img;

  document.getElementById("tech-text-2").innerHTML = data.tech.text2;
  document.getElementById("tech-img").src = data.tech.img;

  document.getElementById("current-use-1").innerHTML = data.use1;
  document.getElementById("current-use-2").innerHTML = data.use2;
}

/* ===== CLICK + ANIMACIONES ===== */
buttons.forEach((btn, index) => {
  btn.addEventListener("click", () => {

    const section = btn.closest(".image-section");
    const image = section.querySelector("img");

    /* 1️⃣ Animación de imagen (feedback inmediato) */
    image.classList.remove("image-animate-down");
    image.classList.add("image-animate-up");

    /* 2️⃣ Selección de data según botón */
    const keys = Object.keys(modalData);
    const selectedKey = keys[index];
    const selectedData = modalData[selectedKey];

    /* 3️⃣ Abrir modal tras 1s */
    setTimeout(() => {
      loadModalContent(selectedData);

      modal.classList.remove("hidden");
    }, 1000);

    /* 4️⃣ Retorno de la imagen */
    setTimeout(() => {
      image.classList.remove("image-animate-up");
      image.classList.add("image-animate-down");
    }, 2000);
  });
});

/* ===== CIERRE DEL MODAL ===== */
closeBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});
