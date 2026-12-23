/* =====================================================================
   CONTENIDO DEL PORTAFOLIO
   Este es el único archivo que necesitas editar para cambiar textos,
   fotos y videos. Cada proyecto tiene su página en  tu-sitio/#<id>.

   T('texto en inglés', 'texto en español')  → texto bilingüe.
   Si el texto es igual en ambos idiomas: T('texto').

   Agregar una foto a un proyecto:
     1. Sube la imagen a la carpeta media/ (JPG, PNG o WEBP, idealmente < 500 KB).
     2. Agrega una línea en "gallery":
        { src: 'media/mi-foto.jpg', ...T('Pie de foto en inglés', 'Pie de foto en español') },

   Agregar un video de YouTube (se reproduce dentro de la página):
        { url: 'https://youtu.be/XXXXXXXXXXX', ...T('Título', 'Título') },   → en "videos"

   Agregar un video propio (MP4, idealmente < 50 MB):
        { src: 'media/mi-video.mp4', ...T('Título', 'Título') },             → en "clips"

   Cambiar la portada de la tarjeta:  cover: { src: 'media/mi-foto.jpg' }
   ===================================================================== */
const T = (en, es) => ({ en, es: es === undefined ? en : es });

const PROJECTS = [
{
  id: 'efuse', solo: true, tags: ['sim', 'elec'], cover: { src: 'media/efuse-tpe.webp' },
  org: T('Mercedes-Benz AG'), year: '2026', status: 'done',
  title: T('Automated optimization pipeline for a high-voltage eFuse circuit', 'Pipeline de optimización automatizada para un circuito eFuse de alto voltaje'),
  summary: T('Python software that drives LTspice in batch mode and optimizes a high-voltage protection circuit with TPE, CMA-ES and NSGA-II.', 'Software en Python que controla LTspice en modo por lotes y optimiza un circuito de protección de alto voltaje con TPE, CMA-ES y NSGA-II.'),
  facts: [[T('Context', 'Contexto'), T('Internship, HV Architecture & Powernet, Charging Innovation & Prototyping', 'Prácticas, HV Architecture & Powernet, Charging Innovation & Prototyping')], [T('Year', 'Año'), T('Mar – Aug 2026', 'Mar – ago 2026')], [T('Tools', 'Herramientas'), T('Python, LTspice, Optuna (TPE, CMA-ES, NSGA-II)')]],
  kpis: [],
  challenge: T('Tuning the component parameters of a high-voltage eFuse protection circuit by hand meant running many manual simulation iterations, and each new circuit started the process again.', 'Ajustar a mano los parámetros de los componentes de un circuito de protección eFuse de alto voltaje implicaba muchas iteraciones manuales de simulación, y cada circuito nuevo empezaba el proceso de cero.'),
  approach: [
    T('The program runs LTspice in batch mode, varies the component parameters and evaluates the simulation results automatically.', 'El programa ejecuta LTspice en modo por lotes, varía los parámetros de los componentes y evalúa automáticamente los resultados de la simulación.'),
    T('Optimization with Tree-structured Parzen Estimator (TPE) and CMA-ES, and NSGA-II for multi-objective problems.', 'Optimización con Tree-structured Parzen Estimator (TPE) y CMA-ES, y NSGA-II para problemas multiobjetivo.'),
    T('A central configuration file lets the tool be applied to new circuits without changing the code.', 'Un archivo de configuración central permite aplicar la herramienta a circuitos nuevos sin cambiar el código.')
  ],
  results: T('The software replaced manual circuit-tuning iterations with a repeatable optimization loop. I presented it in the team\'s technical meeting and documented it in a detailed user manual. The reference letter from Mercedes-Benz singles it out as particularly noteworthy.', 'El software sustituyó las iteraciones manuales de ajuste por un ciclo de optimización repetible. Lo presenté en la reunión técnica del equipo y lo documenté en un manual de usuario detallado. La carta de referencia de Mercedes-Benz lo destaca de manera especial.'),
  role: T("I developed the software independently during my internship: the LTspice batch control, the parameter variation and evaluation, the optimization methods, the configuration file, the presentation to the team and the user manual.", "Desarrollé el software de forma independiente durante mis prácticas: el control de LTspice por lotes, la variación y evaluación de parámetros, los métodos de optimización, el archivo de configuración, la presentación al equipo y el manual de usuario."),
  note: T('Circuit details are confidential to Mercedes-Benz AG.', 'Los detalles del circuito son confidenciales de Mercedes-Benz AG.'),
  gallery: [], videos: [], clips: []
},
{
  id: 'efuse-hv-testing', solo: true, tags: ['elec'], cover: { src: 'media/hv-efuse-bench-cover.webp' },
  org: T('Mercedes-Benz AG'), year: '2026', status: 'done',
  title: T('Commissioning and high-voltage testing of an eFuse prototype', 'Puesta en marcha y pruebas en alto voltaje de un prototipo de eFuse'),
  summary: T('Assembled the board, extended a dedicated test bench and tested an electronic high-voltage fuse up to 850 V and 30 A.', 'Ensamblé la tarjeta, amplié un banco de pruebas dedicado y probé un fusible electrónico de alto voltaje hasta 850 V y 30 A.'),
  facts: [[T('Context', 'Contexto'), T('Internship, HV Architecture & Powernet, Charging Innovation & Prototyping', 'Prácticas, HV Architecture & Powernet, Charging Innovation & Prototyping')], [T('Year', 'Año'), T('Mar – Aug 2026', 'Mar – ago 2026')], [T('Tools', 'Herramientas'), T('High-voltage test bench, oscilloscope, LTspice, ISO 21498')]],
  kpis: [[T('850 V'), T('operating voltage tested', 'voltaje de operación probado')], [T('30 A'), T('test current', 'corriente de prueba')]],
  challenge: T('Bring a prototype of an electronic high-voltage fuse (eFuse) into operation and verify its behavior, from low voltage up to the operating voltage of the high-voltage on-board network.', 'Poner en marcha un prototipo de fusible electrónico de alto voltaje (eFuse) y verificar su comportamiento, desde bajo voltaje hasta el voltaje de operación de la red de a bordo de alto voltaje.'),
  approach: [
    T('Completed the high-voltage training (HV2) and studied ISO 21498, which sets the electrical requirements and tests for high-voltage components and systems in electric vehicles, together with publications and internal documents on eFuse technology.', 'Completé la capacitación de alto voltaje (HV2) y estudié la norma ISO 21498, que fija los requisitos eléctricos y las pruebas para componentes y sistemas de alto voltaje en vehículos eléctricos, junto con publicaciones y documentos internos sobre la tecnología eFuse.'),
    T('Assembled the PCB and extended a dedicated high-voltage test bench for eFuses.', 'Ensamblé la tarjeta y amplié un banco de pruebas de alto voltaje dedicado a eFuses.'),
    T('Modified the protection circuitry and designed the oscilloscope measurement setup.', 'Modifiqué el circuito de protección y diseñé el montaje de medición con osciloscopio.'),
    T('Tested the eFuse first up to 60 V with currents up to 10 A, then up to 850 V with currents up to 30 A, and compared its behavior with LTspice simulations.', 'Probé el eFuse primero hasta 60 V con corrientes de hasta 10 A y después hasta 850 V con corrientes de hasta 30 A, y comparé su comportamiento con simulaciones en LTspice.')
  ],
  results: T('The prototype was commissioned and tested up to an operating voltage of 850 V at currents up to 30 A, with its behavior also studied in simulation.', 'El prototipo se puso en marcha y se probó hasta un voltaje de operación de 850 V con corrientes de hasta 30 A, y su comportamiento también se estudió en simulación.'),
  role: T("I carried out the commissioning: the board assembly, the test bench extension, the changes to the protection circuitry, the measurement setup, the low- and high-voltage tests and the LTspice simulations.", "Realicé la puesta en marcha: el ensamble de la tarjeta, la ampliación del banco de pruebas, los cambios al circuito de protección, el montaje de medición, las pruebas en bajo y alto voltaje y las simulaciones en LTspice."),
  note: T('Cover image is illustrative. Technical details are confidential to Mercedes-Benz AG.', 'La imagen de portada es ilustrativa. Los detalles técnicos son confidenciales de Mercedes-Benz AG.'),
  gallery: [], videos: [], clips: []
},
{
  id: 'hv-short-circuit-rig', tags: ['elec', 'robot'], cover: { src: 'media/hv-shortcircuit-cover.webp' },
  org: T('Mercedes-Benz AG'), year: '2026', status: 'done',
  title: T('High-voltage short-circuit test rig for in-vehicle tests', 'Equipo de pruebas de cortocircuito en alto voltaje para pruebas en vehículo'),
  summary: T('PLC-controlled rig for high-voltage short-circuit tests inside a test vehicle, with short-circuit currents up to 15 kA.', 'Equipo controlado por PLC para pruebas de cortocircuito en alto voltaje dentro de un vehículo de pruebas, con corrientes de cortocircuito de hasta 15 kA.'),
  facts: [[T('Context', 'Contexto'), T('Internship, HV Architecture & Powernet, Charging Innovation & Prototyping', 'Prácticas, HV Architecture & Powernet, Charging Innovation & Prototyping')], [T('Year', 'Año'), T('Mar – Aug 2026', 'Mar – ago 2026')], [T('Tools', 'Herramientas'), T('Siemens TIA Portal, SIMATIC S7-300, IGBTs, safety relays', 'Siemens TIA Portal, SIMATIC S7-300, IGBTs, relevadores de seguridad')]],
  kpis: [[T('15 kA'), T('short-circuit current in vehicle tests', 'corriente de cortocircuito en las pruebas en vehículo')]],
  challenge: T('Build a test rig that applies controlled high-voltage short circuits in a vehicle, so that the behavior of the high-voltage on-board network can be measured in the car itself.', 'Construir un equipo de pruebas que aplique cortocircuitos controlados en alto voltaje dentro de un vehículo, para medir el comportamiento de la red de a bordo de alto voltaje en el propio auto.'),
  approach: [
    T('Electrical and mechanical build of the rig, including the wiring of the high-power components: IGBTs, resistors, capacitors and switches.', 'Construcción eléctrica y mecánica del equipo, incluido el cableado de los componentes de alta potencia: IGBTs, resistencias, capacitores e interruptores.'),
    T('Researched and selected suitable safety relays.', 'Investigación y selección de relevadores de seguridad adecuados.'),
    T('Implemented the PLC control and programmed the short-circuit test sequence with two-path logic in Siemens TIA Portal for a SIMATIC S7-300.', 'Implementación del control con PLC y programación de la secuencia de prueba de cortocircuito con lógica de dos rutas en Siemens TIA Portal para un SIMATIC S7-300.'),
    T('Integrated the rig into the test vehicle and made the high-voltage connections.', 'Integración del equipo en el vehículo de pruebas y conexión del alto voltaje.')
  ],
  results: T('The rig was used in successful high-voltage short-circuit tests in the vehicle, with short-circuit currents of up to 15 kA.', 'El equipo se usó en pruebas exitosas de cortocircuito en alto voltaje en el vehículo, con corrientes de cortocircuito de hasta 15 kA.'),
  role: T("I was substantially involved in both the electrical and the mechanical build. I wired the high-power components, selected the safety relays, implemented the PLC control and programmed the test sequence, integrated the rig into the vehicle with its high-voltage connections, and took part in the in-vehicle tests.", "Participé de manera determinante en la construcción eléctrica y mecánica. Cableé los componentes de alta potencia, seleccioné los relevadores de seguridad, implementé el control con PLC y programé la secuencia de prueba, integré el equipo en el vehículo con sus conexiones de alto voltaje y participé en las pruebas en el vehículo."),
  note: T('Cover image is illustrative. Technical details are confidential to Mercedes-Benz AG.', 'La imagen de portada es ilustrativa. Los detalles técnicos son confidenciales de Mercedes-Benz AG.'),
  gallery: [], videos: [], clips: []
},
{
  id: 'schneider', tags: ['sim', 'robot', 'vision'], cover: { src: 'media/schneider-cover.webp' },
  org: T('Schneider Electric challenge', 'Reto Schneider Electric'), year: '2025', status: 'done',
  title: T('Cobot inspection cell validated with a digital twin', 'Celda de inspección con cobot validada mediante gemelo digital'),
  summary: T('A Lexium cobot and a vision sensor cut final inspection of circuit breakers from 90 minutes to under 4.', 'Un cobot Lexium y un sensor de visión redujeron la inspección final de interruptores de 90 minutos a menos de 4.'),
  facts: [[T('Partner', 'Socio formador'), T('Schneider Electric')], [T('Course', 'Materia'), T('Automation of Manufacturing Systems', 'Automatización de Sistemas de Manufactura')], [T('Year', 'Año'), T('Mar – Jun 2025', 'Mar – jun 2025')], [T('Team', 'Equipo'), T('11 students, team lead', '11 estudiantes, líder del equipo')], [T('Tools', 'Herramientas'), T('Lexium cobot, M262 PLC, EcoStruxure Machine Expert Twin, Datalogic P15, VPM Lite')]],
  kpis: [[T('−95.6 %'), T('inspection time per unit', 'tiempo de inspección por unidad')], [T('3:54'), T('cycle in min:s, from 90 min', 'ciclo en min:s, antes 90 min')], [T('54.7 %'), T('ROI over three years', 'ROI a tres años')], [T('1.94 yr', '1.94 años'), T('payback period', 'periodo de recuperación')]],
  challenge: T('At workstation 9 of a circuit-breaker line, one operator checked ten quality points by hand, fitted the front cover and copied a paper checklist into Excel. At 1.5 hours per unit, the station was the bottleneck of an eight-hour line. Schneider Electric asked for at least a 30 % reduction in inspection time, a return of at least 10 % and a budget under MXN 1.5 million, using its own automation products.', 'En la estación 9 de una línea de interruptores, un operador revisaba diez puntos de calidad a mano, colocaba la tapa frontal y pasaba una lista de verificación en papel a Excel. Con 1.5 horas por unidad, la estación era el cuello de botella de una línea de ocho horas. Schneider Electric pidió reducir al menos 30 % el tiempo de inspección, un retorno de al menos 10 % y un presupuesto menor a MXN 1.5 millones, con sus propios productos de automatización.'),
  approach: [
    T('A Lexium cobot with a 3 kg payload positions a Datalogic P15 vision sensor at ten inspection points without moving its base. Fitting the lid was dropped because its weight exceeded the payload.', 'Un cobot Lexium de 3 kg de carga lleva un sensor de visión Datalogic P15 a diez puntos de inspección sin mover su base. Se descartó colocar la tapa porque su peso superaba la carga del robot.'),
    T('An M262 PLC links the HMI start button to the cobot, counts inspection steps from the camera trigger, latches the pass/fail result of each point and times the cycle.', 'Un PLC M262 enlaza el botón de inicio de la HMI con el cobot, cuenta los pasos de inspección a partir del disparo de la cámara, registra el resultado de cada punto y mide el tiempo de ciclo.'),
    T('A 7-inch HMI written in Spanish for the plant operators shows a red or green indicator per point and the running cycle time.', 'Una HMI de 7 pulgadas, en español para los operadores de planta, muestra un indicador rojo o verde por punto y el tiempo de ciclo.'),
    T('The vision program in VPM Lite has four levels: event counter, case selector, pattern matching and a Boolean pass/fail output.', 'El programa de visión en VPM Lite tiene cuatro niveles: contador de eventos, selector de caso, búsqueda de patrón y salida booleana de aprobado/rechazado.'),
    T('The full routine was simulated in EcoStruxure Machine Expert Twin to check trajectories, collisions, singularities and cycle time before running on hardware donated by Schneider Electric.', 'La rutina completa se simuló en EcoStruxure Machine Expert Twin para verificar trayectorias, colisiones, singularidades y tiempo de ciclo antes de ejecutarla en el hardware donado por Schneider Electric.'),
    T('A fixture with UHMW pads holds the breaker in place, and an FMEA covered vision misreads, misalignment, path deviation and an unsecured part.', 'Un fixture con almohadillas de UHMW sujeta el interruptor, y un AMEF cubrió lecturas erróneas de visión, desalineación, desviación de trayectoria y pieza mal sujeta.')
  ],
  results: T('The routine measured 234 seconds on hardware, a 95.6 % reduction against the manual process and well beyond the 30 % target. That frees more than 5,700 labor hours and about MXN 680,000 per year. The proposal costs MXN 1.32 million, inside the budget, with a three-year ROI of 54.7 % and a payback of 1.94 years.', 'La rutina midió 234 segundos en el equipo real, una reducción de 95.6 % frente al proceso manual y muy por encima de la meta de 30 %. Eso libera más de 5,700 horas de trabajo y cerca de MXN 680,000 al año. La propuesta cuesta MXN 1.32 millones, dentro del presupuesto, con un ROI a tres años de 54.7 % y recuperación en 1.94 años.'),
  role: T("I led the team of eleven. I programmed the Lexium cobot routine myself: the moves to the ten inspection points, the camera trigger and the counter signal sent to the PLC at each point. I also wrote the technical justification for choosing the cobot, based on its payload and on reaching all ten points without moving its base. Beyond that, I took part in the PLC and HMI integration, the vision setup and the digital twin.", "Lideré el equipo de once integrantes. Programé personalmente la rutina del cobot Lexium: los movimientos a los diez puntos de inspección, el disparo de la cámara y la señal de conteo que se envía al PLC en cada punto. También redacté la justificación técnica para elegir el cobot, basada en su carga útil y en que alcanza los diez puntos sin mover su base. Además, participé en la integración del PLC y la HMI, la configuración de visión y el gemelo digital."),
  gallery: [
    { src: 'media/schneider-1.webp', ...T('System integration: PLC, HMI, cobot and vision sensor.', 'Integración del sistema: PLC, HMI, cobot y sensor de visión.') },
    { src: 'media/schneider-2.webp', ...T('Digital twin of the cell in EcoStruxure Machine Expert Twin.', 'Gemelo digital de la celda en EcoStruxure Machine Expert Twin.') },
    { src: 'media/schneider-3.webp', ...T('Operator HMI with per-point results and cycle time.', 'HMI del operador con resultado por punto y tiempo de ciclo.') },
    { src: 'media/schneider-4.webp', ...T('Pattern-matching inspection in Datalogic VPM Lite.', 'Inspección por búsqueda de patrón en Datalogic VPM Lite.') },
    { src: 'media/schneider-5.webp', ...T('Cell layout and breaker fixture.', 'Layout de la celda y fixture del interruptor.') }
  ], videos: [], clips: []
},
{
  id: 'diram-interface-board', solo: true, tags: ['elec'], cover: { src: 'media/diram-1.webp' },
  org: T('Diram S.A. de C.V.'), year: '2025', status: 'done',
  title: T('Opto-isolated PNP-to-NPN interface board', 'Tarjeta de interfaz optoaislada de PNP a NPN'),
  summary: T('A PCB that lets a robot with PNP outputs drive a dispenser with NPN inputs.', 'Un PCB que permite que un robot con salidas PNP controle un dispensador con entradas NPN.'),
  facts: [[T('Company', 'Empresa'), T('Diram S.A. de C.V., San Pedro Garza García')], [T('Context', 'Contexto'), T('Electronics design internship', 'Prácticas en diseño electrónico')], [T('Year', 'Año'), T('Jan – Jun 2025', 'Ene – jun 2025')], [T('Tools', 'Herramientas'), T('Altium Designer, VisualCAM')]],
  kpis: [],
  challenge: T('A robot with PNP (sourcing) outputs had to control a dispenser whose inputs expect NPN (sinking) signals. The two cannot be wired directly, and the connection had to meet industrial safety requirements.', 'Un robot con salidas PNP (que entregan corriente) debía controlar un dispensador cuyas entradas esperan señales NPN (que absorben corriente). Ambos no pueden conectarse directamente, y la conexión debía cumplir requisitos de seguridad industrial.'),
  approach: [
    T('Took the interface from schematic to PCB layout in Altium Designer.', 'Llevé la interfaz del esquemático al layout del PCB en Altium Designer.'),
    T('Designed an opto-isolated stage that separates the robot side from the dispenser side.', 'Diseñé una etapa optoaislada que separa el lado del robot del lado del dispensador.'),
    T('Added relay-based switching to give the dispenser the signal type it expects, with flyback protection on the relay coils.', 'Agregué conmutación por relevadores para entregar al dispensador el tipo de señal que espera, con protección flyback en las bobinas.'),
    T('Selected components and laid out the board with attention to signal integrity and industrial safety requirements.', 'Seleccioné los componentes y distribuí la tarjeta cuidando la integridad de señal y los requisitos de seguridad industrial.'),
    T('Ran a DFM analysis in VisualCAM to confirm the board was robust and producible.', 'Realicé un análisis DFM en VisualCAM para confirmar que la tarjeta fuera robusta y fabricable.')
  ],
  results: T('The design was completed and the board was ordered for manufacturing, so that the robot with PNP outputs can drive the dispenser with NPN inputs.', 'El diseño se terminó y la tarjeta se mandó a fabricar, para que el robot con salidas PNP pueda controlar el dispensador con entradas NPN.'),
  role: T('I designed the board from schematic to layout, which included the component selection, the signal integrity and the industrial safety requirements. In parallel, I managed and maintained the component libraries and ran DFM analyses in VisualCAM to keep designs robust, producible and aligned with manufacturing constraints. Working in an industrial setting showed me how design decisions are discussed, reviewed and iterated within a team, and how reliability, documentation and manufacturability shape real-world hardware development.', 'Diseñé la tarjeta del esquemático al layout, incluyendo la selección de componentes, la integridad de señal y los requisitos de seguridad industrial. En paralelo, administré y mantuve las bibliotecas de componentes y realicé análisis DFM en VisualCAM para que los diseños fueran robustos, fabricables y acordes con las restricciones de manufactura. Trabajar en un entorno industrial me mostró cómo se discuten, revisan e iteran las decisiones de diseño en equipo, y el papel central que tienen la confiabilidad, la documentación y la manufacturabilidad en el desarrollo de hardware real.'),
  gallery: [
    { src: 'media/diram-1.webp', ...T('3D view of the interface board in Altium Designer.', 'Vista 3D de la tarjeta de interfaz en Altium Designer.') }
  ], videos: [], clips: []
},
{
  id: 'fred-factory', tags: ['robot', 'sim'], cover: { src: 'media/fred-1.webp' },
  org: T('FrED Factory · Tec de Monterrey'), year: '2025', status: 'done',
  title: T('Robotic electronics-assembly station', 'Estación robotizada de ensamble electrónico'),
  summary: T('An ABB IRB 1100 and a Siemens PLC assemble the electronics of FrED in a six-station production line.', 'Un ABB IRB 1100 y un PLC Siemens ensamblan la electrónica de FrED en una línea de producción de seis estaciones.'),
  facts: [[T('Program', 'Programa'), T('FrED Factory, Tec de Monterrey')], [T('Course', 'Materia'), T('Automation of Manufacturing Systems', 'Automatización de Sistemas de Manufactura')], [T('Year', 'Año'), T('2025')], [T('Team', 'Equipo'), T('6 students, team lead', '6 estudiantes, líder del equipo')], [T('Tools', 'Herramientas'), T('ABB IRB 1100, RAPID, RobotStudio, Siemens S7-1200, TIA Portal, Process Simulate, Plant Simulation')]],
  kpis: [[T('5'), T('RAPID assembly routines', 'rutinas de ensamble en RAPID')], [T('5'), T('units built in one production run', 'unidades fabricadas en una corrida')], [T('2'), T('digital twins: cell and line', 'gemelos digitales: celda y línea')], [T('3'), T('part widths handled by one gripper', 'anchos de pieza con un solo gripper')]],
  challenge: T('FrED Factory automates the production of FrED, a desktop fiber-extrusion device used for teaching, across five assembly stations and one quality-inspection station. Station 2 assembles the electronics: an Arduino Mega, a RAMPS shield, a Raspberry Pi and two A4988 stepper drivers, which an operator then wires and closes.', 'FrED Factory automatiza la fabricación de FrED, un dispositivo de extrusión de fibra de escritorio para docencia, en cinco estaciones de ensamble y una de inspección de calidad. La estación 2 ensambla la electrónica: un Arduino Mega, un shield RAMPS, una Raspberry Pi y dos drivers A4988, que después un operador cablea y cierra.'),
  approach: [
    T('ABB IRB 1100 with an OmniCore C30 controller running five RAPID routines, one per unit. Each part follows approach, linear descent, release and a push move to seat the pins; transit moves use joint motion and insertions use slow linear motion.', 'ABB IRB 1100 con controlador OmniCore C30 y cinco rutinas en RAPID, una por unidad. Cada pieza sigue aproximación, descenso lineal, liberación y un empuje para asentar los pines; los traslados usan movimiento articular y las inserciones, movimiento lineal lento.'),
    T('Safety interlocks: the routine starts only with the doors closed, the part detected and a start command from the HMI. A TRAP interrupt stops the robot if a sensor drops mid-routine. E-stop and a two-colour Andon tower complete the station.', 'Enclavamientos: la rutina solo arranca con puertas cerradas, pieza detectada y la orden de inicio desde la HMI. Una interrupción TRAP detiene el robot si un sensor se desactiva durante la rutina. Paro de emergencia y torre Andon de dos colores completan la estación.'),
    T('A Siemens S7-1200 PLC exchanges signals with the OmniCore over Profinet. Ladder logic handles station start, the gripper valves, a cycle counter and two timers.', 'Un PLC Siemens S7-1200 intercambia señales con el OmniCore por Profinet. La lógica en escalera controla el arranque de la estación, las válvulas del gripper, un contador de ciclos y dos temporizadores.'),
    T('The HMI shows start/stop, statistics and a live progress bar driven by robot signals at each subtask.', 'La HMI muestra arranque/paro, estadísticas y una barra de progreso que avanza con las señales del robot en cada subtarea.'),
    T('A pneumatic gripper on an SMC MHZ2-16D with T-shaped fingers sized for three part widths, plus 3D-printed and laser-cut fixtures, feeders and storage organized with 5S and Kanban.', 'Un gripper neumático sobre un SMC MHZ2-16D con dedos en T para tres anchos de pieza, además de fixtures, alimentadores y almacenes impresos en 3D y cortados con láser, organizados con 5S y Kanban.'),
    T('A Process Simulate twin of the cell, and a Plant Simulation model of the whole line built from measured KPIs, which located the bottleneck between stations 1 and 2.', 'Un gemelo de la celda en Process Simulate y un modelo de toda la línea en Plant Simulation construido con los KPIs medidos, que ubicó el cuello de botella entre las estaciones 1 y 2.')
  ],
  results: T('The station built five units in one production run with an average cycle of 16 min 24 s per unit, against an initial cycle near 8 minutes. Defective RAMPS shields in the supplied stock forced several reassemblies, which explains the gap and the variability.', 'La estación fabricó cinco unidades en una corrida con un ciclo promedio de 16 min 24 s por unidad, frente a un ciclo inicial cercano a 8 minutos. Shields RAMPS defectuosos en el inventario obligaron a reensamblar varias unidades, lo que explica la diferencia y la variabilidad.'),
  role: T("I led the team of six and wrote the complete robot program from scratch: five RAPID routines with pick, place and push sequences, a safety interrupt tied to the door and part sensors, and the Profinet signals that drive the gripper and the HMI progress bar. I also worked on the PLC integration, the fixtures and the production run.", "Lideré el equipo de seis integrantes y escribí desde cero el programa completo del robot: cinco rutinas en RAPID con secuencias de toma, colocación y empuje, una interrupción de seguridad ligada a los sensores de puerta y de pieza, y las señales por Profinet que controlan el gripper y la barra de progreso de la HMI. También trabajé en la integración con el PLC, los fixtures y la corrida de producción."),
  gallery: [
    { src: 'media/fred-1.webp', ...T('Robot station and operator station.', 'Estación del robot y estación del operador.') },
    { src: 'media/fred-2.webp', ...T('Robot cell with feeders, fixture and HMI.', 'Celda del robot con alimentadores, fixture y HMI.') },
    { src: 'media/fred-4.webp', ...T('Robot trajectories for one unit.', 'Trayectorias del robot para una unidad.') },
    { src: 'media/fred-3.webp', ...T('Digital twin of the cell in Process Simulate.', 'Gemelo digital de la celda en Process Simulate.') },
    { src: 'media/fred-5.webp', ...T('Station HMI: control screen.', 'HMI de la estación: pantalla de control.') },
    { src: 'media/fred-6.webp', ...T('Gripper assembly drawing.', 'Plano de ensamble del gripper.') },
    { src: 'media/fred-8.webp', ...T('Control cabinet wiring with ferrules and terminal blocks.', 'Cableado del gabinete con terminales y clemas.') },
    { src: 'media/fred-7.webp', ...T('Electronics subassemblies from the production run.', 'Subensambles electrónicos de la corrida de producción.') },
    { src: 'media/fred-9.webp', ...T('Final cell layout.', 'Layout final de la celda.') }
  ],
  videos: [
    { url: 'https://www.youtube.com/watch?v=NMYnXPAtxl8', ...T('One complete robot routine', 'Una rutina completa del robot') },
    { url: 'https://www.youtube.com/watch?v=qNP7Kxg6Dns', ...T('Cell digital twin in Process Simulate', 'Gemelo de la celda en Process Simulate') },
    { url: 'https://youtu.be/z9zMRa_9x70', ...T('Line model in Plant Simulation', 'Modelo de la línea en Plant Simulation') }
  ], clips: []
},
{
  id: 'abb-packaging', tags: ['robot', 'sim', 'vision'], cover: { src: 'media/abb-cad.webp' },
  org: T('ABB challenge', 'Reto ABB'), year: '2025', status: 'done',
  title: T('Bottle packaging and palletizing cell', 'Celda de empaque y paletizado de botellas'),
  summary: T('Two ABB IRB 4600 robots, a vision station and a mobile robot, validated in RobotStudio.', 'Dos robots ABB IRB 4600, una estación de visión y un robot móvil, validados en RobotStudio.'),
  facts: [[T('Partner', 'Socio formador'), T('ABB')], [T('Course', 'Materia'), T('Design and Development of Robots', 'Diseño y Desarrollo de Robots')], [T('Year', 'Año'), T('May 2025', 'Mayo 2025')], [T('Team', 'Equipo'), T('4 students, team lead', '4 estudiantes, líder del equipo')], [T('Tools', 'Herramientas'), T('RobotStudio, RAPID, SolidWorks, Cognex In-Sight')]],
  kpis: [[T('14'), T('cases per minute', 'cajas por minuto')], [T('+20 %'), T('over the manual process', 'frente al proceso manual')], [T('99 %'), T('projected uptime', 'disponibilidad proyectada')], [T('PL d'), T('ISO 13849-1, Category 3', 'ISO 13849-1, categoría 3')]],
  challenge: T('ABB issued a request for quotation on behalf of a customer whose manual packing of 5 L and 8.5 L bottles could not keep up with demand. The cell had to pack, inspect and palletize both sizes safely, with traceability.', 'ABB emitió una solicitud de cotización para un cliente cuyo empaque manual de botellas de 5 L y 8.5 L no alcanzaba la demanda. La celda debía empacar, inspeccionar y paletizar ambos tamaños de forma segura y con trazabilidad.'),
  approach: [
    T('Two ABB IRB 4600-60/2.05 robots, sized for four 8.5 L bottles (about 40 kg) plus tooling.', 'Dos robots ABB IRB 4600-60/2.05, dimensionados para cuatro botellas de 8.5 L (unos 40 kg) más la herramienta.'),
    T('An 8-cup vacuum gripper picks four bottles and fills two cases per cycle. Adjustable levers change the cup pitch between bottle sizes, so no tool changer is needed.', 'Un gripper de vacío de 8 ventosas toma cuatro botellas y llena dos cajas por ciclo. Palancas ajustables cambian la separación entre ventosas según el tamaño, sin cambiador de herramienta.'),
    T('A fork-style end effector stacks the cases onto a MiR500 autonomous mobile robot.', 'Un efector tipo horquilla apila las cajas sobre un robot móvil autónomo MiR500.'),
    T('A Cognex In-Sight 7800 checks bottle shape, cap, dispenser, label position and printed text with OCR, sends OK/NOK to the PLC and logs every result to SQL.', 'Una Cognex In-Sight 7800 revisa forma, tapa, dispensador, posición de etiqueta y texto impreso con OCR, envía OK/NOK al PLC y registra cada resultado en SQL.'),
    T('RAPID programs and line-sensor logic validated in RobotStudio; SolidWorks layout with fencing, E-stops and a 0.25 m/s speed limit when people are within 2.5 m.', 'Programas en RAPID y lógica de sensores de línea validados en RobotStudio; layout en SolidWorks con cercado, paros de emergencia y límite de 0.25 m/s cuando hay personas a menos de 2.5 m.')
  ],
  results: T('The simulated cell reached 14 cases per minute against 12 for the manual process, with a projected uptime of 99 %. The safety design follows ANSI/RIA R15.06, ISO 10218 and ISO 13849-1 Category 3, Performance Level d.', 'La celda simulada alcanzó 14 cajas por minuto frente a 12 del proceso manual, con una disponibilidad proyectada de 99 %. El diseño de seguridad sigue ANSI/RIA R15.06, ISO 10218 e ISO 13849-1 categoría 3, nivel de desempeño d.'),
  role: T("I led the team of four through every phase, from analyzing ABB's request for quotation to the final documentation. I took part in every subsystem: robot sizing, end-effector design, the RobotStudio simulation, the vision inspection, and the safety and cost analysis.", "Lideré el equipo de cuatro integrantes en todas las fases, desde el análisis de la solicitud de cotización de ABB hasta la documentación final. Participé en todos los subsistemas: el dimensionamiento de los robots, el diseño de los efectores, la simulación en RobotStudio, la inspección por visión y los análisis de seguridad y de costos."),
  gallery: [
    { src: 'media/abb-cad.webp', ...T('Cell layout in SolidWorks: conveyors, robots, fencing and pallet.', 'Layout de la celda en SolidWorks: transportadores, robots, cercado y tarima.') },
    { src: 'media/abb-1.webp', ...T('Complete cell simulated in RobotStudio.', 'Celda completa simulada en RobotStudio.') },
    { src: 'media/abb-3.webp', ...T('Conveyor guarding and safety fencing.', 'Guardas del transportador y cercado de seguridad.') },
    { src: 'media/abb-4.webp', ...T('8-cup vacuum gripper for 5 L and 8.5 L bottles.', 'Gripper de vacío de 8 ventosas para botellas de 5 L y 8.5 L.') },
    { src: 'media/abb-5.webp', ...T('Fork-style palletizing end effector.', 'Efector de paletizado tipo horquilla.') },
    { src: 'media/abb-6.webp', ...T('Bottle inspection: all features detected.', 'Inspección de botella: todas las características detectadas.') }
  ],
  videos: [{ url: 'https://youtu.be/UQCpB7KY3GY', ...T('Cell simulation in RobotStudio', 'Simulación de la celda en RobotStudio') }], clips: []
},
{
  id: 'drone-landing', tags: ['ctrl', 'vision', 'elec', 'sim'], cover: { src: 'media/drone-cover.webp' },
  org: T('Capstone · Tec de Monterrey', 'Proyecto final · Tec de Monterrey'), year: '2026', status: 'done',
  title: T('Camera-based precision landing on an oscillating platform', 'Aterrizaje de precisión guiado por cámara sobre una plataforma oscilatoria'),
  summary: T('A low-cost quadrotor lands on a platform that heaves at a random frequency, using one onboard camera and a predictive touchdown gate on a Raspberry Pi 5.', 'Un cuadrirrotor de bajo costo aterriza sobre una plataforma que oscila a una frecuencia aleatoria, con una sola cámara a bordo y una compuerta predictiva de contacto en una Raspberry Pi 5.'),
  facts: [[T('Course', 'Materia'), T('Design and Implementation of Mechatronic Systems', 'Diseño e Implementación de Sistemas Mecatrónicos')], [T('Partner', 'Socio formador'), T('Green Tech Innovation')], [T('Year', 'Año'), T('Aug – Dec 2026', 'Ago – dic 2026')], [T('Team', 'Equipo'), T('3 students, team lead', '3 estudiantes, líder del equipo')], [T('Tools', 'Herramientas'), T('F450, Pixhawk 2.4.8 / ArduCopter, Raspberry Pi 5, OV9281 camera, OpenCV ArUco, Python, Gazebo Harmonic, ArduPilot SITL, Vicon, Arduino')]],
  kpis: [[T('38 / 48'), T('valid flight attempts landed successfully', 'intentos de vuelo válidos con aterrizaje exitoso')], [T('0.33 → 0.25 m/s'), T('median touchdown speed with the speed gate', 'velocidad mediana de contacto con la compuerta')], [T('3.9 cm'), T('touchdown error measured with Vicon', 'error de contacto medido con Vicon')], [T('37 Hz'), T('pad poses on board', 'poses de la plataforma a bordo')]],
  challenge: T('Land a low-cost quadrotor with no GPS or position source on a pad that heaves 10–15 cm at a frequency drawn at random between 0.2 and 0.5 Hz while it moves along a zigzag. The drone sees the pad only through its own camera, and its climb rate follows a command with 0.3 s of dead time and a 0.3 s lag, a large part of a final descent that lasts about 1.6 s.', 'Aterrizar un cuadrirrotor de bajo costo, sin GPS ni otra fuente de posición, sobre una plataforma que sube y baja 10–15 cm a una frecuencia aleatoria entre 0.2 y 0.5 Hz mientras avanza en zigzag. El dron solo ve la plataforma con su propia cámara, y su velocidad vertical sigue la orden con 0.3 s de tiempo muerto y 0.3 s de retraso, una parte importante de un descenso final de unos 1.6 s.'),
  approach: [
    T('Oscillating platform: a scissor lift moved by a NEMA 17 stepper through a GT2 belt, on a skid-steered base with six DC gear motors and two L298N bridges. A single Arduino UNO drives both motions and draws a new frequency every cycle, so there is no fixed period to learn.', 'Plataforma oscilatoria: un mecanismo de tijera movido por un motor a pasos NEMA 17 con banda GT2, sobre una base con dirección diferencial de seis motorreductores y dos puentes L298N. Un solo Arduino UNO controla ambos movimientos y elige una nueva frecuencia en cada ciclo, así que no hay un periodo fijo que aprender.'),
    T('Vehicle integration: F450 frame with a Pixhawk 2.4.8 running ArduCopter, a Raspberry Pi 5 and an OV9281 global-shutter camera at 60 fps in a 3D-printed mount, the Pi powered from the flight battery through an XL4015 converter, and MAVLink over a 921 600 baud serial link.', 'Integración del vehículo: estructura F450 con un Pixhawk 2.4.8 con ArduCopter, una Raspberry Pi 5 y una cámara OV9281 con obturador global a 60 fps en un soporte impreso en 3D, la Pi alimentada desde la batería de vuelo con un convertidor XL4015, y MAVLink por un enlace serial a 921 600 baud.'),
    T('Vision: a nested ArUco pad (180 mm marker, a 19.4 mm marker inside it and a ring of eight 30 mm markers) solved as a single pose from every visible marker, tilt-compensated with the measured attitude.', 'Visión: una plataforma con marcadores ArUco anidados (un marcador de 180 mm, uno de 19.4 mm dentro de él y un anillo de ocho de 30 mm), resuelta como una sola pose con todos los marcadores visibles y compensada por la inclinación medida del dron.'),
    T('Control: a Kalman filter on the relative horizontal position, a Singer model for the pad height, and a PID law with feedforward of the platform acceleration, with gains chosen by a phase-margin rule on the identified attitude delay.', 'Control: un filtro de Kalman sobre la posición horizontal relativa, un modelo de Singer para la altura de la plataforma y una ley PID con prealimentación de la aceleración de la plataforma, con ganancias elegidas por un criterio de margen de fase sobre el retardo de actitud identificado.'),
    T('Contact window: at every control cycle near the commit height, the Raspberry Pi simulates the rest of the descent (platform prediction, identified dead time and lag, saturated control law and the commands already sent) and commits only if the predicted touchdown speed is below 0.35 m/s. It replaced an earlier phase-synchronization design that never triggered on irregular motion.', 'Ventana de contacto: en cada ciclo de control cerca de la altura de compromiso, la Raspberry Pi simula el resto del descenso (predicción de la plataforma, tiempo muerto y retraso identificados, ley de control saturada y las órdenes ya enviadas) y solo baja si la velocidad de contacto predicha es menor a 0.35 m/s. Sustituyó un diseño anterior de sincronización por fase que nunca se activaba con un movimiento irregular.'),
    T('Simulation: Gazebo Harmonic with ArduPilot SITL running the same Python controller as the drone, a camera remapped with the real lens calibration, and realism models calibrated metric by metric against the flight logs.', 'Simulación: Gazebo Harmonic con ArduPilot SITL ejecutando el mismo controlador en Python que el dron, una cámara con la calibración real del lente y modelos de realismo calibrados métrica por métrica contra los registros de vuelo.'),
    T('Flight tests in a flight cage, with Vicon motion capture as an independent ground truth that the controller never used.', 'Pruebas de vuelo en una jaula de vuelo, con captura de movimiento Vicon como referencia independiente que el controlador nunca usó.')
  ],
  results: T('Over three parameter sets, the drone landed successfully in 38 of 48 valid attempts (79 %). In a paired simulation ablation with 20 seeds per arm, removing the speed gate raised the median touchdown speed from 0.25 to 0.33 m/s (p = 0.007). With the identified vehicle model, the mean predicted touchdown speed was within 0.01 m/s of the measured one, and in one Vicon flight the drone touched down 3.9 cm from the center. The calibrated simulator predicted 85 % success against 83 % in flight with the same code. The open issue is what happens after contact: some landings tipped or slid off, which calls for an immediate disarm or a way to hold the drone on the pad. We are preparing a journal manuscript on this work, with me as first author.', 'En tres conjuntos de parámetros, el dron aterrizó con éxito en 38 de 48 intentos válidos (79 %). En una ablación pareada en simulación con 20 semillas por brazo, quitar la compuerta de velocidad subió la velocidad mediana de contacto de 0.25 a 0.33 m/s (p = 0.007). Con el modelo identificado del vehículo, la velocidad de contacto predicha quedó en promedio a 0.01 m/s de la medida, y en un vuelo con Vicon el dron tocó la plataforma a 3.9 cm del centro. El simulador calibrado predijo 85 % de éxito frente a 83 % en vuelo con el mismo código. El pendiente es lo que pasa después del contacto: algunos aterrizajes se voltearon o resbalaron, lo que pide un desarme inmediato o una forma de sujetar el dron a la plataforma. Estamos preparando un manuscrito para revista sobre este trabajo, conmigo como primer autor.'),
  role: T("I led the team of three and worked on every part of the system: the electronic integration of the camera, Raspberry Pi 5 and Pixhawk on the F450, the oscillating platform, the vision pipeline and the landing controller, the Gazebo and SITL simulation and its calibration against flight logs, the flight tests, and the journal manuscript.", "Lideré el equipo de tres integrantes y trabajé en todas las partes del sistema: la integración electrónica de la cámara, la Raspberry Pi 5 y el Pixhawk en el F450, la plataforma oscilatoria, el pipeline de visión y el controlador de aterrizaje, la simulación en Gazebo y SITL y su calibración con los registros de vuelo, las pruebas de vuelo y el manuscrito para revista."),
  gallery: [
    { src: 'media/drone-cover.webp', ...T('F450 quadrotor with the Raspberry Pi 5 and the downward camera.', 'Cuadrirrotor F450 con la Raspberry Pi 5 y la cámara hacia abajo.') },
    { src: 'media/drone-hardware.webp', ...T('Onboard hardware as flown: top view, underside and side view over the pad.', 'Hardware a bordo como voló: vista superior, inferior y lateral sobre la plataforma.') },
    { src: 'media/drone-platform.webp', ...T('The oscillating platform with the ArUco landing pad.', 'La plataforma oscilatoria con la plataforma de aterrizaje ArUco.') },
    { src: 'media/drone-platform-cad.webp', ...T('CAD model of the scissor lift and its belt-driven carriage.', 'Modelo CAD del mecanismo de tijera y su carro movido por banda.') },
    { src: 'media/drone-pad.webp', ...T('Nested ArUco pad: large marker, small marker inside it and a ring of eight markers.', 'Plataforma ArUco anidada: marcador grande, marcador pequeño dentro de él y un anillo de ocho marcadores.') },
    { src: 'media/drone-gazebo.webp', ...T('Gazebo scene: the F450 model over the lift and the two-axis table that reproduce the platform motion.', 'Escena en Gazebo: el modelo del F450 sobre el elevador y la mesa de dos ejes que reproducen el movimiento de la plataforma.') },
    { src: 'media/drone-cage.webp', ...T('Landing on the moving platform in the flight cage.', 'Aterrizaje sobre la plataforma en movimiento en la jaula de vuelo.') },
    { src: 'media/drone-vicon-cage.webp', ...T('Flight cage with the Vicon motion-capture cameras.', 'Jaula de vuelo con las cámaras de captura de movimiento Vicon.') },
    { src: 'media/drone-vicon-m3.webp', ...T('Vicon flight: drone and platform heights, and horizontal error down to 3.9 cm at contact.', 'Vuelo con Vicon: alturas del dron y de la plataforma, y error horizontal de 3.9 cm al contacto.') },
    { src: 'media/drone-ablation.webp', ...T('Simulation ablation: touchdown speed with and without the speed gate and the delay model.', 'Ablación en simulación: velocidad de contacto con y sin la compuerta de velocidad y el modelo de retardo.') }
  ], videos: [], clips: [
    { src: 'media/drone-replay.mp4', ...T('3D replay of a recorded flight: the drone holds over the platform as it heaves.', 'Reproducción 3D de un vuelo grabado: el dron se mantiene sobre la plataforma mientras sube y baja.') }
  ]
},
{
  id: 'ecoshell-telemetry', tags: ['elec'], cover: { src: 'media/ecoshell-car.webp' },
  org: T('Escudería EcoShell · Tec de Monterrey'), year: '2024', status: 'done',
  title: T('Motor controller temperature telemetry for a Shell Eco-marathon car', 'Telemetría de temperatura del controlador del motor para un auto del Shell Eco-marathon'),
  summary: T('ESP32 and NTC thermistor measurement of the motor controller temperature, calibrated with the Steinhart–Hart equation.', 'Medición de la temperatura del controlador del motor con ESP32 y termistor NTC, calibrada con la ecuación de Steinhart–Hart.'),
  facts: [[T('Team', 'Equipo'), T('Escudería EcoShell, electronics area', 'Escudería EcoShell, área de electrónica')], [T('Type', 'Tipo'), T('Extracurricular student team', 'Equipo estudiantil extracurricular')], [T('Competition', 'Competencia'), T('Shell Eco-marathon Americas 2024')], [T('Year', 'Año'), T('2024')], [T('Tools', 'Herramientas'), T('ESP32, NTC 10 kΩ thermistor, MATLAB, C++')]],
  kpis: [],
  challenge: T('Escudería EcoShell is the Tecnológico de Monterrey student team that designs and builds a high-efficiency prototype car for the Shell Eco-marathon. The electronics area needed to monitor the temperature of the motor controller while the car runs.', 'Escudería EcoShell es el equipo estudiantil del Tecnológico de Monterrey que diseña y construye un prototipo de alta eficiencia para el Shell Eco-marathon. El área de electrónica necesitaba monitorear la temperatura del controlador del motor mientras el auto está en marcha.'),
  approach: [
    T('Measurement chain: the temperature changes the resistance of an NTC 10 kΩ thermistor, a voltage divider turns it into an analog voltage, and the ESP32 ADC digitizes it. The firmware runs the chain backwards to estimate the temperature.', 'Cadena de medición: la temperatura cambia la resistencia de un termistor NTC de 10 kΩ, un divisor de voltaje la convierte en un voltaje analógico y el ADC del ESP32 lo digitaliza. El firmware recorre la cadena en sentido inverso para estimar la temperatura.'),
    T('With the divider and the ADC sharing the same reference, the thermistor resistance is Rt = R·(ADCmax / ADC − 1), independent of the supply voltage.', 'Como el divisor y el ADC comparten la misma referencia, la resistencia del termistor es Rt = R·(ADCmax / ADC − 1), sin depender del voltaje de alimentación.'),
    T('Characterized the thermistor from 25 to 87 °C, recording its voltage and resistance at each temperature.', 'Caracterización del termistor de 25 a 87 °C, registrando su voltaje y resistencia en cada temperatura.'),
    T('Fitted the Steinhart–Hart coefficients A, B and C from three calibration points (25, 35 and 45 °C) by solving the linear system in MATLAB.', 'Ajuste de los coeficientes A, B y C de Steinhart–Hart a partir de tres puntos de calibración (25, 35 y 45 °C), resolviendo el sistema lineal en MATLAB.'),
    T('Implemented the conversion on the ESP32 and tested the system under real operating conditions, reading the temperature over serial.', 'Implementación de la conversión en el ESP32 y pruebas del sistema en condiciones reales de operación, leyendo la temperatura por puerto serial.')
  ],
  results: T('The team competed in the Shell Eco-marathon Americas 2024, its first participation, and passed all the electronics technical inspections, an important achievement for the electronics area.', 'El equipo compitió en el Shell Eco-marathon Americas 2024, su primera participación, y aprobó todas las inspecciones técnicas de electrónica, un logro importante para el área de electrónica.'),
  role: T('As a member of the electronics team, I led the development of the motor controller temperature telemetry: the thermistor circuit and its integration with the ESP32, the characterization and Steinhart–Hart calibration, the conversion firmware and the tests under real operating conditions.', 'Como integrante del equipo de electrónica, lideré el desarrollo de la telemetría de temperatura del controlador del motor: el circuito del termistor y su integración con el ESP32, la caracterización y calibración con Steinhart–Hart, el firmware de conversión y las pruebas en condiciones reales de operación.'),
  gallery: [
    { src: 'media/ecoshell-car.webp', ...T('Render of the team\'s prototype for the Shell Eco-marathon Americas 2024.', 'Render del prototipo del equipo para el Shell Eco-marathon Americas 2024.') },
    { src: 'media/ecoshell-idea.webp', ...T('Measurement chain, from temperature to ADC value and back to an estimated temperature.', 'Cadena de medición, de la temperatura al valor del ADC y de regreso a una temperatura estimada.') },
    { src: 'media/ecoshell-characterization.webp', ...T('Thermistor characterization from 25 to 87 °C.', 'Caracterización del termistor de 25 a 87 °C.') },
    { src: 'media/ecoshell-steinhart.webp', ...T('Steinhart–Hart model and the MATLAB solution for its coefficients.', 'Modelo de Steinhart–Hart y la solución de sus coeficientes en MATLAB.') }
  ], videos: [], clips: []
},
{
  id: 'inverted-pendulum', tags: ['ctrl', 'sim'], cover: { src: 'media/pendulum-photo.webp' },
  org: T('Tec de Monterrey'), year: '2024', status: 'done',
  title: T('Rotary inverted pendulum control', 'Control de péndulo invertido rotatorio'),
  summary: T('State-feedback controller designed by pole placement and validated on a Quanser Qube-Servo 3.', 'Controlador por retroalimentación de estados diseñado por asignación de polos y validado en un Quanser Qube-Servo 3.'),
  facts: [[T('Course', 'Materia'), T('Design of Control Systems', 'Diseño de Sistemas de Control')], [T('Year', 'Año'), T('Oct 2024', 'Oct 2024')], [T('Team', 'Equipo'), T('5 students, team lead', '5 estudiantes, líder del equipo')], [T('Tools', 'Herramientas'), T('MATLAB, Simulink, QUARC, Quanser Qube-Servo 3')]],
  kpis: [[T('6.81 %'), T('overshoot specification', 'sobrepaso especificado')], [T('1.54 s'), T('settling-time specification', 'tiempo de establecimiento especificado')], [T('−2.60 ± j3.04'), T('dominant closed-loop poles', 'polos dominantes en lazo cerrado')], [T('rank 4'), T('controllability matrix', 'matriz de controlabilidad')]],
  scope: true,
  challenge: T('Keep the pendulum of a Quanser Qube-Servo 3 upright with a state-feedback controller designed to meet an overshoot of 6.81 % and a settling time of 1.54 s, while the arm follows a reference.', 'Mantener invertido el péndulo de un Quanser Qube-Servo 3 con un controlador por retroalimentación de estados diseñado para un sobrepaso de 6.81 % y un tiempo de establecimiento de 1.54 s, mientras el brazo sigue una referencia.'),
  approach: [
    T('Linearized the Euler–Lagrange equations into a state-space model with arm angle, pendulum angle and their velocities as states and motor voltage as input, and checked it against the virtual lab.', 'Linealicé las ecuaciones de Euler–Lagrange en un modelo de espacio de estados con ángulo del brazo, ángulo del péndulo y sus velocidades como estados y el voltaje del motor como entrada, y lo comparé con el laboratorio virtual.'),
    T('Converted the specification into ζ = 0.650 and ωn = 4.00 rad/s, giving dominant poles at −2.60 ± j3.04, with two fast poles at −40 and −45.', 'Convertí la especificación en ζ = 0.650 y ωn = 4.00 rad/s, con polos dominantes en −2.60 ± j3.04 y dos polos rápidos en −40 y −45.'),
    T('Verified controllability: the controllability matrix has rank 4.', 'Verifiqué la controlabilidad: la matriz de controlabilidad tiene rango 4.'),
    T('Computed the gain with the transformation-matrix method and confirmed it with the companion-form method: K = [−4.42 49.27 −1.87 3.26].', 'Calculé la ganancia con el método de la matriz de transformación y la confirmé con el método de forma compañera: K = [−4.42 49.27 −1.87 3.26].'),
    T('Implemented the controller in Simulink with QUARC for real-time hardware-in-the-loop operation, estimating velocities with high-pass filters.', 'Implementé el controlador en Simulink con QUARC para operación en tiempo real con hardware en el lazo, estimando velocidades con filtros pasa-altas.')
  ],
  results: T('On the hardware the pendulum stayed upright while the arm tracked a square-wave reference, and returned to equilibrium after every manual push, both with and without the inertia disk.', 'En el equipo real el péndulo se mantuvo invertido mientras el brazo seguía una referencia cuadrada, y volvió al equilibrio tras cada empuje manual, con y sin el disco de inercia.'),
  role: T("I led the team of five through both stages of the project. The first stage was the state-space model and its check against the virtual lab. The second covered choosing the poles from the specification, the controllability check, computing the gain with both methods, and the hardware tests on the Qube-Servo 3 with and without the inertia disk.", "Lideré el equipo de cinco integrantes en las dos etapas del proyecto. La primera fue el modelo en espacio de estados y su comparación con el laboratorio virtual. La segunda abarcó la elección de los polos a partir de la especificación, la verificación de controlabilidad, el cálculo de la ganancia con ambos métodos y las pruebas en el Qube-Servo 3 con y sin el disco de inercia."),
  gallery: [
    { src: 'media/pendulum-photo.webp', ...T('Quanser Qube-Servo 3 used for the hardware tests.', 'Quanser Qube-Servo 3 usado en las pruebas en hardware.') },
    { src: 'media/pendulum-1.webp', ...T('Rotary pendulum model and coordinates.', 'Modelo del péndulo rotatorio y sus coordenadas.') },
    { src: 'media/pendulum-2.webp', ...T('Measured arm and pendulum angles; spikes are manual disturbances.', 'Ángulos medidos del brazo y del péndulo; los picos son perturbaciones manuales.') }
  ], videos: [], clips: []
},
{
  id: 'semi-automated-vehicle', tags: ['ctrl', 'elec'], cover: { src: 'media/vehicle-photo.webp', contain: true },
  org: T('John Deere challenge', 'Reto John Deere'), year: '2024', status: 'done',
  title: T('Semi-automated vehicle', 'Vehículo semiautomatizado'),
  summary: T('Battery-powered STM32 vehicle with manual and automatic modes, PID distance and speed control, and obstacle detection.', 'Vehículo con batería basado en STM32, con modos manual y automático, control PID de distancia y velocidad, y detección de obstáculos.'),
  facts: [[T('Partner', 'Socio formador'), T('John Deere')], [T('Course', 'Materia'), T('Industrial Automation', 'Automatización Industrial')], [T('Year', 'Año'), T('Nov 2024', 'Nov 2024')], [T('Team', 'Equipo'), T('4 students, team lead', '4 estudiantes, líder del equipo')], [T('Tools', 'Herramientas'), T('STM32F103C8, STM32CubeIDE, STM32CubeMonitor, C')]],
  kpis: [[T('0.33 %'), T('closed-loop distance error', 'error de distancia en lazo cerrado')], [T('301 / 300 cm'), T('travelled vs commanded', 'recorrido frente a ordenado')], [T('410 cm'), T('open-loop result, for comparison', 'resultado en lazo abierto, como referencia')], [T('500 cm · 15 s'), T('timed move, on target', 'recorrido por tiempo, sin error')]],
  challenge: T('Build a battery-powered vehicle that can be driven manually from a phone or run on its own: controlling speed, distance and direction, following predefined sequences, detecting and avoiding obstacles, and reporting its state through LEDs, an LCD and Bluetooth.', 'Construir un vehículo con batería que pueda manejarse manualmente desde un celular o funcionar por sí solo: controlar velocidad, distancia y dirección, seguir secuencias predefinidas, detectar y evadir obstáculos, e informar su estado mediante LEDs, una LCD y Bluetooth.'),
  approach: [
    T('STM32F103C8 at 72 MHz with one timer per task: TIM1 for the control interrupts, TIM2 for the ultrasonic sensor, TIM3 for the motor PWM and TIM4 for the steering servo.', 'STM32F103C8 a 72 MHz con un temporizador por tarea: TIM1 para las interrupciones de control, TIM2 para el sensor ultrasónico, TIM3 para el PWM del motor y TIM4 para el servo de dirección.'),
    T('Hardware: encoder DC motor on an L298 H-bridge, MG996R servo for steering, HC-SR04 ultrasonic sensor, MPU6050 IMU, HC-05 Bluetooth, 16×2 LCD over I²C, status LEDs and an XL4015 step-down converter from the battery.', 'Hardware: motor CD con encoder en un puente H L298, servo MG996R para la dirección, sensor ultrasónico HC-SR04, IMU MPU6050, Bluetooth HC-05, LCD de 16×2 por I²C, LEDs de estado y un convertidor reductor XL4015 desde la batería.'),
    T('Distance and speed from the encoder (280 counts per revolution, 6.3 cm wheels), with a trapezoidal velocity profile and an experimentally fitted map from speed to PWM duty.', 'Distancia y velocidad a partir del encoder (280 cuentas por vuelta, ruedas de 6.3 cm), con un perfil de velocidad trapezoidal y un mapa de velocidad a PWM ajustado experimentalmente.'),
    T('Open-loop baseline first, then closed-loop control of distance, speed and direction. For distance, the derivative term was dropped because of encoder noise, leaving a PI controller.', 'Primero una línea base en lazo abierto y después control en lazo cerrado de distancia, velocidad y dirección. En distancia se omitió la acción derivativa por el ruido del encoder, quedando un controlador PI.'),
    T('Manual mode drives the car in all directions with commands from a phone over Bluetooth; automatic mode runs predefined distance, speed and timed sequences and stops when the ultrasonic sensor detects an obstacle.', 'El modo manual mueve el auto en todas direcciones con comandos desde el celular por Bluetooth; el modo automático ejecuta secuencias predefinidas de distancia, velocidad y tiempo, y se detiene cuando el sensor ultrasónico detecta un obstáculo.'),
    T('Live plots of internal variables with STM32CubeMonitor during tuning.', 'Gráficas en vivo de variables internas con STM32CubeMonitor durante la sintonización.')
  ],
  results: T('Commanded to 300 cm, the vehicle overshot to 410 cm in open loop and stopped at 301 cm in closed loop, a 0.33 % error. In timed mode it covered 500 cm in 15 s with no distance error. In the final demonstration it ran in manual and automatic modes, detected obstacles, and completed the distance competition at 1.63, 3.26 and 4.88 m.', 'Con una orden de 300 cm, el vehículo llegó a 410 cm en lazo abierto y se detuvo en 301 cm en lazo cerrado, un error de 0.33 %. En el modo por tiempo recorrió 500 cm en 15 s sin error de distancia. En la demostración final funcionó en modo manual y automático, detectó obstáculos y completó la competencia de distancia a 1.63, 3.26 y 4.88 m.'),
  role: T("I led the team of four with an incremental plan: first open loop, then closed loop, testing each peripheral on its own before integrating it. I worked on the STM32 timers, interrupts and PWM, the encoder-based distance and speed measurement, the trapezoidal profile and the controller tuning, the Bluetooth command interface, and the final integration and debugging of hardware and software.", "Lideré el equipo de cuatro integrantes con un plan incremental: primero lazo abierto y después lazo cerrado, probando cada periférico por separado antes de integrarlo. Trabajé en los temporizadores, interrupciones y PWM del STM32, la medición de distancia y velocidad con el encoder, el perfil trapezoidal y la sintonización del controlador, la interfaz de comandos por Bluetooth, y la integración y depuración final de hardware y software."),
  gallery: [
    { src: 'media/vehicle-photo.webp', ...T('The vehicle with its HC-SR04 ultrasonic sensor at the front.', 'El vehículo con su sensor ultrasónico HC-SR04 al frente.') },
    { src: 'media/vehicle-side.webp', ...T('Side view: STM32, H-bridge, LCD and steering servo.', 'Vista lateral: STM32, puente H, LCD y servo de dirección.') },
    { src: 'media/vehicle-connections.webp', ...T('Connection diagram of all the components.', 'Diagrama de conexiones de todos los componentes.') },
    { src: 'media/vehicle-pinout.webp', ...T('STM32F103 pin configuration in STM32CubeIDE.', 'Configuración de pines del STM32F103 en STM32CubeIDE.') },
    { src: 'media/vehicle-bluetooth.webp', ...T('Manual mode: commands sent from a phone over Bluetooth.', 'Modo manual: comandos enviados desde el celular por Bluetooth.') },
    { src: 'media/vehicle-obstacle.webp', ...T('Obstacle detection with the ultrasonic sensor.', 'Detección de obstáculos con el sensor ultrasónico.') },
    { src: 'media/vehicle-lcd.webp', ...T('Status shown on the LCD.', 'Estado mostrado en la LCD.') },
    { src: 'media/vehicle-distance.webp', ...T('Distance competition run.', 'Recorrido de la competencia de distancia.') },
    { src: 'media/vehicle-5.webp', ...T('Trapezoidal velocity profile.', 'Perfil de velocidad trapezoidal.') },
    { src: 'media/vehicle-3.webp', ...T('Open loop: the vehicle overshoots the target.', 'Lazo abierto: el vehículo rebasa la meta.') },
    { src: 'media/vehicle-2.webp', ...T('Closed loop: encoder distance follows the profile to 301 cm.', 'Lazo cerrado: la distancia del encoder sigue el perfil hasta 301 cm.') },
    { src: 'media/vehicle-4.webp', ...T('Timed mode: 500 cm in 15 s.', 'Modo por tiempo: 500 cm en 15 s.') }
  ], videos: [], clips: []
},
{
  id: 'tractor-cabin', tags: ['elec', 'ctrl', 'sim'], cover: { src: 'media/cabin-1.webp' },
  org: T('John Deere challenge', 'Reto John Deere'), year: '2024', status: 'done',
  title: T('Temperature control for a tractor cabin', 'Control de temperatura para la cabina de un tractor'),
  summary: T('Analog op-amp control with hysteresis and a thermal model of a scale tractor cabin.', 'Control analógico con amplificadores operacionales e histéresis, y modelo térmico de una cabina de tractor a escala.'),
  facts: [[T('Partner', 'Socio formador'), T('John Deere')], [T('Course', 'Materia'), T('Troubleshooting Processes', 'Procesos de Diagnóstico')], [T('Year', 'Año'), T('Oct 2024', 'Oct 2024')], [T('Team', 'Equipo'), T('4 students, team lead', '4 estudiantes, líder del equipo')], [T('Tools', 'Herramientas'), T('Proteus, LM741/LM358, LM35, NTC thermistor, SolidWorks')]],
  kpis: [[T('40 ± 3 °C'), T('cabin comfort band', 'banda de confort de la cabina')], [T('100 °C'), T('heater over-temperature cut-off', 'corte por sobretemperatura')], [T('±3 °C'), T('hysteresis on both loops', 'histéresis en ambos lazos')]],
  challenge: T('Use engine heat to warm a tractor cabin. In a scale model, a 40 W heater stands in for the engine and a fan carries its heat into the cabin, which must stay in a comfort band without letting the heater overheat.', 'Aprovechar el calor del motor para calentar la cabina de un tractor. En una maqueta, un calefactor de 40 W representa al motor y un ventilador lleva su calor a la cabina, que debe mantenerse en una banda de confort sin que el calefactor se sobrecaliente.'),
  approach: [
    T('Safety loop: an NTC thermistor, linearized with a divider and scaled with non-inverting and differential amplifiers so 50–100 °C maps to 0–5 V, cuts the heater at 100 °C.', 'Lazo de seguridad: un termistor NTC, linealizado con un divisor y escalado con amplificadores no inversor y diferencial para que 50–100 °C equivalga a 0–5 V, corta el calefactor a 100 °C.'),
    T('Comfort loop: an LM35 scaled so 55–95 °C maps to 0–3 V is compared with an adjustable setpoint to switch the fan.', 'Lazo de confort: un LM35 escalado para que 55–95 °C equivalga a 0–3 V se compara con un setpoint ajustable para activar el ventilador.'),
    T('Schmitt-trigger comparators give ±3 °C of hysteresis, and IRF640 and IRF540 MOSFETs switch the heater and the fan.', 'Comparadores tipo Schmitt dan ±3 °C de histéresis, y MOSFETs IRF640 e IRF540 conmutan el calefactor y el ventilador.'),
    T('Thermal model: heater radiation, fan airflow, conduction through the MDF walls and the time to heat or cool across the band.', 'Modelo térmico: radiación del calefactor, flujo del ventilador, conducción por las paredes de MDF y el tiempo para calentar o enfriar dentro de la banda.')
  ],
  results: T('Both loops worked in simulation and on the bench. Two problems were solved along the way: the LM35 signal jumped every time the fan switched, fixed with a voltage follower and separate power supplies; and the PLA cabin lost too much heat, so it was rebuilt in MDF with foam insulation.', 'Ambos lazos funcionaron en simulación y en el banco. En el camino se resolvieron dos problemas: la señal del LM35 saltaba cada vez que conmutaba el ventilador, corregido con un seguidor de voltaje y fuentes separadas; y la cabina de PLA perdía demasiado calor, por lo que se reconstruyó en MDF con aislante.'),
  role: T("I led the team of four and worked on the signal conditioning: the thermistor linearization, the LM35 scaling and the hysteresis comparators. I also worked on the thermal model and on the build and debugging, where we solved the sensor loading problem with a voltage follower and rebuilt the cabin in insulated MDF.", "Lideré el equipo de cuatro integrantes y trabajé en el acondicionamiento de señal: la linealización del termistor, el escalamiento del LM35 y los comparadores con histéresis. También trabajé en el modelo térmico y en la construcción y depuración, donde resolvimos el problema de carga del sensor con un seguidor de voltaje y reconstruimos la cabina en MDF aislado."),
  gallery: [
    { src: 'media/cabin-1.webp', ...T('Scale cabin and engine box on the bench.', 'Cabina y caja del motor a escala en el banco.') },
    { src: 'media/cabin-2.webp', ...T('Bench test with power supplies and meters.', 'Prueba en banco con fuentes y multímetros.') },
    { src: 'media/cabin-3.webp', ...T('Op-amp signal conditioning and comparator circuit.', 'Circuito de acondicionamiento y comparación con amplificadores operacionales.') },
    { src: 'media/cabin-5.webp', ...T('Simulated thermistor output after linearization.', 'Salida simulada del termistor tras la linealización.') },
    { src: 'media/cabin-4.webp', ...T('CAD model of the tractor.', 'Modelo CAD del tractor.') },
    { src: 'media/cabin-6.webp', ...T('Insulation added inside the cabin.', 'Aislante agregado dentro de la cabina.') }
  ], videos: [], clips: []
},
{
  id: 'dc-power-supply', tags: ['elec', 'sim'], cover: { src: 'media/power-2.webp' },
  org: T('Tec de Monterrey'), year: '2024', status: 'done',
  title: T('Regulated ±12 V DC power supply', 'Fuente de alimentación regulada de ±12 V CD'),
  summary: T('Linear supply from 127 V mains, simulated in Proteus and LTspice and built on a custom PCB.', 'Fuente lineal desde la red de 127 V, simulada en Proteus y LTspice y construida en un PCB propio.'),
  facts: [[T('Course', 'Materia'), T('Implementation of Mechatronic Systems', 'Implementación de Sistemas Mecatrónicos')], [T('Year', 'Año'), T('Jun 2024', 'Jun 2024')], [T('Team', 'Equipo'), T('4 students, team lead', '4 estudiantes, líder del equipo')], [T('Tools', 'Herramientas'), T('Proteus, LTspice, Altium Designer')]],
  kpis: [[T('2.9 %'), T('measured ripple, limit 6 %', 'rizado medido, límite 6 %')], [T('±12 V'), T('regulated output', 'salida regulada')], [T('2 A'), T('maximum output current', 'corriente máxima')], [T('3'), T('PCB iterations', 'iteraciones de PCB')]],
  challenge: T('Build a ±12 V DC source from 127 V AC mains with at most 6 % ripple before regulation, up to 2 A of output current and overcurrent protection.', 'Construir una fuente de ±12 V CD desde la red de 127 V CA con un rizado máximo de 6 % antes de la regulación, hasta 2 A de salida y protección contra sobrecorriente.'),
  approach: [
    T('Transformer, 2W10 bridge rectifier, two 15,000 µF filter capacitors sized by hand calculation from the ripple target, and LM7812/LM7912 regulators.', 'Transformador, puente rectificador 2W10, dos capacitores de filtro de 15,000 µF dimensionados por cálculo a partir de la meta de rizado y reguladores LM7812/LM7912.'),
    T('Simulated in Proteus and cross-checked in LTspice, stage by stage.', 'Simulada en Proteus y verificada en LTspice, etapa por etapa.'),
    T('PCB designed in Altium Designer; a perforated-board prototype and two boards with soldering problems preceded the working third board.', 'PCB diseñado en Altium Designer; un prototipo en placa perforada y dos tarjetas con problemas de soldadura precedieron a la tercera tarjeta funcional.'),
    T('Fuse, switch and power LED for protection and indication.', 'Fusible, interruptor y LED de encendido para protección e indicación.')
  ],
  results: T('Measured ripple was 2.9 % against 2.7 % in simulation, inside the 6 % limit, with a flat ±12 V output after regulation. The review noted that the PCB traces were too thin for the full current, a point to fix in a next revision.', 'El rizado medido fue de 2.9 % frente a 2.7 % en simulación, dentro del límite de 6 %, con una salida plana de ±12 V después de la regulación. En la revisión se identificó que las pistas del PCB eran demasiado delgadas para la corriente máxima, un punto a corregir en una siguiente versión.'),
  role: T("I led the team of four through the full cycle: sizing the filter capacitors by hand calculation, simulating in Proteus and LTspice, laying out the PCB in Altium Designer, building and soldering the three board iterations, and measuring each stage on the oscilloscope.", "Lideré el equipo de cuatro integrantes en todo el ciclo: el dimensionamiento de los capacitores de filtro por cálculo, la simulación en Proteus y LTspice, el diseño del PCB en Altium Designer, la construcción y soldadura de las tres iteraciones de la tarjeta y la medición de cada etapa en el osciloscopio."),
  gallery: [
    { src: 'media/power-1.webp', ...T('Assembled power supply board.', 'Tarjeta de la fuente ensamblada.') },
    { src: 'media/power-2.webp', ...T('3D view of the PCB in Altium Designer.', 'Vista 3D del PCB en Altium Designer.') },
    { src: 'media/power-3.webp', ...T('PCB layout.', 'Layout del PCB.') },
    { src: 'media/power-4.webp', ...T('LTspice schematic.', 'Esquemático en LTspice.') },
    { src: 'media/power-5.webp', ...T('Filtered output: 400 mV peak-to-peak ripple.', 'Salida filtrada: rizado de 400 mV pico a pico.') },
    { src: 'media/power-6.webp', ...T('Regulated output on the oscilloscope.', 'Salida regulada en el osciloscopio.') }
  ], videos: [], clips: []
},
{
  id: 'vibrating-platform', tags: ['elec'], cover: { src: 'media/vibe-fea.webp' },
  org: T('Tec de Monterrey'), year: '2024', status: 'done',
  title: T('Bass-responsive vibrating platform', 'Plataforma vibratoria que responde a los graves'),
  summary: T('A floor that vibrates with the low frequencies of music, from microphone to 110 V motor.', 'Una plataforma que vibra con las frecuencias bajas de la música, del micrófono al motor de 110 V.'),
  facts: [[T('Course', 'Materia'), T('Mechatronics Integration', 'Integración Mecatrónica')], [T('Year', 'Año'), T('Jun 2024', 'Jun 2024')], [T('Team', 'Equipo'), T('4 students, team lead', '4 estudiantes, líder del equipo')], [T('Tools', 'Herramientas'), T('Arduino, Altium Designer, SolidWorks, SolidWorks Simulation')]],
  kpis: [[T('≈ 100 Hz'), T('low-pass cut-off', 'frecuencia de corte')], [T('120 kg'), T('static FEA load', 'carga en FEA estático')], [T('40 W'), T('110 V AC vibration motor', 'motor vibratorio de 110 V CA')]],
  challenge: T('Add a tactile dimension to music: a 60 × 60 cm platform that vibrates in step with the bass.', 'Agregar una dimensión táctil a la música: una plataforma de 60 × 60 cm que vibra al ritmo de los graves.'),
  approach: [
    T('A KY-038 microphone feeds an RC low-pass filter (330 Ω, 4.7 µF, cut-off near 100 Hz) into the Arduino.', 'Un micrófono KY-038 alimenta un filtro pasa-bajas RC (330 Ω, 4.7 µF, corte cerca de 100 Hz) hacia el Arduino.'),
    T('Firmware folds the signal around its midpoint, takes the peak of each window and maps it to the power of a phase-control AC dimmer that drives the motor.', 'El firmware refleja la señal respecto a su punto medio, toma el pico de cada ventana y lo convierte en la potencia de un dimmer de control de fase que alimenta el motor.'),
    T('Two MDF boards joined by 3D-printed supports: rigid PLA guides and a flexible TPU damper, sized by hand calculation and checked with static and fatigue FEA.', 'Dos tableros de MDF unidos por soportes impresos en 3D: guías rígidas de PLA y un amortiguador flexible de TPU, dimensionados por cálculo y verificados con FEA estático y de fatiga.')
  ],
  results: T('The platform vibrated in sync with the bass of the music. Possible improvements include several motors for a wider frequency range and user controls for intensity.', 'La plataforma vibró en sincronía con los graves de la música. Entre las mejoras posibles están varios motores para un rango de frecuencias más amplio y controles de intensidad para el usuario.'),
  role: T("I led the team of four and focused on the electronics and software. I designed the RC low-pass filter and solved the signal-clarity and compatibility problems. I also integrated the Arduino UNO, the KY-038 microphone and the AC dimmer, and wrote the firmware. I took part in the mechanical design as well, including the FEA of the supports.", "Lideré el equipo de cuatro integrantes y me enfoqué en la electrónica y el software. Diseñé el filtro pasa-bajas RC y resolví los problemas de claridad de señal y de compatibilidad entre componentes. También integré el Arduino UNO, el micrófono KY-038 y el dimmer de CA, y escribí el firmware. Participé además en el diseño mecánico, incluido el análisis por elementos finitos de los soportes."),
  gallery: [
    { src: 'media/vibe-1.webp', ...T('CAD model of the platform.', 'Modelo CAD de la plataforma.') },
    { src: 'media/vibe-2.webp', ...T('Static finite-element analysis.', 'Análisis estático por elementos finitos.') },
    { src: 'media/vibe-3.webp', ...T('Side view with the vibration motor.', 'Vista lateral con el motor vibratorio.') },
    { src: 'media/vibe-4.webp', ...T('Section of a support: PLA guide and TPU damper.', 'Corte de un soporte: guía de PLA y amortiguador de TPU.') },
    { src: 'media/vibe-5.webp', ...T('Schematic: microphone, filter, Arduino and dimmer.', 'Esquemático: micrófono, filtro, Arduino y dimmer.') }
  ], videos: [], clips: []
}
];

const FILTERS = [['all', T('All', 'Todos')], ['sim', T('Simulation & digital twins', 'Simulación y gemelos digitales')], ['robot', T('Robotics & automation', 'Robótica y automatización')], ['ctrl', T('Control', 'Control')], ['elec', T('Electronics', 'Electrónica')], ['vision', T('Vision & AI', 'Visión e IA')]];

const SKILLS = [
  [T('Simulation & digital twins', 'Simulación y gemelos digitales'), ['MATLAB', 'Simulink', 'LTspice', 'Proteus', 'Optuna', 'Process Simulate', 'Plant Simulation', 'Machine Expert Twin', 'RobotStudio', 'Gazebo', 'ArduPilot SITL', T('SolidWorks FEA', 'FEA en SolidWorks')]],
  [T('Robotics & automation', 'Robótica y automatización'), ['ABB RAPID', 'Lexium cobot', 'Siemens TIA Portal', 'S7-1200 / S7-300', 'Schneider M262', 'Profinet', 'HMI', 'ISO 10218 / 13849']],
  [T('Control', 'Control'), [T('State-space design', 'Espacio de estados'), T('Pole placement', 'Asignación de polos'), 'PI / PID', T('Kalman filtering', 'Filtro de Kalman'), T('Motion profiles', 'Perfiles de movimiento'), T('Hysteresis control', 'Control con histéresis'), 'HIL']],
  [T('Electronics', 'Electrónica'), [T('Analog conditioning', 'Acondicionamiento analógico'), T('Power supplies', 'Fuentes de alimentación'), T('High-voltage protection', 'Protección de alto voltaje'), 'Altium Designer', 'KiCad', 'VisualCAM', 'DFM / IPC']],
  [T('Embedded & programming', 'Embebidos y programación'), ['Python', 'MATLAB', 'C / C++', 'STM32 HAL', 'Arduino', 'Raspberry Pi', 'Pixhawk / ArduPilot', 'MAVLink', 'UART · I²C · SPI']],
  [T('Vision & AI', 'Visión e IA'), ['OpenCV', 'YOLOv8', 'ArUco', 'Vicon', 'Cognex In-Sight', 'Datalogic VPM']],
  [T('CAD & fabrication', 'CAD y fabricación'), ['SolidWorks', 'Fusion 360', T('3D printing', 'Impresión 3D'), T('Laser cutting', 'Corte láser')]],
];

