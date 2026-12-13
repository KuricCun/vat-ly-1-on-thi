import { QuestionTranslation } from '../../types';

export const EXAMS_VI_TO_EN: Record<string, QuestionTranslation> = {
  // ===== EXAM 01: HK251 (40 questions) =====
  'hk251-1': {
    lang: 'en',
    text: 'The number of ideal gas molecules contained in $1\\text{ cm}^3$ at a pressure of $1.013 \\cdot 10^5\\text{ Pa}$ and a temperature of $273\\text{ K}$ is:',
    options: [
      '$2.69 \\cdot 10^{25}$',
      '$6.02 \\cdot 10^{23}$',
      '$2.69 \\cdot 10^{19}$',
      '$2.69 \\cdot 10^{16}$',
    ],
  },
  'hk251-2': {
    lang: 'en',
    text: 'At the same temperature, the ratio of the root-mean-square speed of hydrogen molecules ($\\text{H}_2$, $2\\text{ g/mol}$) to that of oxygen molecules ($\\text{O}_2$, $32\\text{ g/mol}$) is:',
    options: ['$16$', '$4$', '$1/4$', '$2$'],
  },
  'hk251-3': {
    lang: 'en',
    text: 'How much heat must be supplied to $2\\text{ mol}$ of a monatomic ideal gas to raise its temperature by $50\\text{ K}$ in an isobaric process?',
    options: ['$1246.5\\text{ J}$', '$831\\text{ J}$', '$2908.5\\text{ J}$', '$2077.5\\text{ J}$'],
  },
  'hk251-4': {
    lang: 'en',
    text: 'When an ideal gas undergoes an adiabatic expansion, which of the following statements is **correct**?',
    options: [
      'The work done by the gas equals the decrease in its internal energy.',
      'The temperature of the gas increases.',
      'The pressure of the gas remains constant.',
      'The gas absorbs heat from the surroundings.',
    ],
  },
  'hk251-5': {
    lang: 'en',
    text: 'An ideal gas undergoes the cycle $A \\to B \\to C \\to A$ on the $p\\text{–}V$ diagram shown in the figure. The work done by the gas over one complete cycle is:',
    options: ['$400\\text{ J}$', '$-400\\text{ J}$', '$800\\text{ J}$', '$-800\\text{ J}$'],
  },
  'hk251-6': {
    lang: 'en',
    text: 'A real heat engine has an efficiency of $25\\%$ and operates between a hot reservoir at $500\\text{ K}$ and a cold reservoir at $300\\text{ K}$. What percentage of the maximum possible efficiency between these two reservoirs does this engine achieve?',
    options: ['$62.5\\%$', '$40\\%$', '$25\\%$', '$160\\%$'],
  },
  'hk251-7': {
    lang: 'en',
    text: 'An ideal heat pump (reversed Carnot cycle) is used to heat a room at $27^\\circ\\text{C}$ when the outdoor temperature is $7^\\circ\\text{C}$. For every $1\\text{ kJ}$ of work supplied to the pump, the heat delivered into the room is:',
    options: ['$14\\text{ kJ}$', '$1.07\\text{ kJ}$', '$15\\text{ kJ}$', '$20\\text{ kJ}$'],
  },
  'hk251-8': {
    lang: 'en',
    text: '$3\\text{ mol}$ of an ideal gas undergoes a free expansion into a vacuum (in a thermally insulated container) so that its volume triples. The entropy change of the gas is:',
    options: ['$0$', '$9.13\\text{ J/K}$', '$-27.4\\text{ J/K}$', '$27.4\\text{ J/K}$'],
  },
  'hk251-9': {
    lang: 'en',
    text: '$200\\text{ g}$ of water at $80^\\circ\\text{C}$ is mixed with $300\\text{ g}$ of water at $20^\\circ\\text{C}$ in a thermally insulated vessel. Neglecting the heat capacity of the vessel, the equilibrium temperature is:',
    options: ['$50^\\circ\\text{C}$', '$44^\\circ\\text{C}$', '$56^\\circ\\text{C}$', '$40^\\circ\\text{C}$'],
  },
  'hk251-10': {
    lang: 'en',
    text: 'One mole of a diatomic ideal gas undergoes a Carnot cycle between two thermal reservoirs at $T_1 = 600\\text{ K}$ and $T_2 = 300\\text{ K}$. During the isothermal expansion, the gas volume increases from $10\\text{ L}$ to $20\\text{ L}$. The heat absorbed from the hot reservoir in one cycle is:',
    options: ['$1728\\text{ J}$', '$3456\\text{ J}$', '$6912\\text{ J}$', '$2304\\text{ J}$'],
  },
  'hk251-11': {
    lang: 'en',
    text: 'For the Carnot cycle in Question 10 ($T_1 = 600\\text{ K}, T_2 = 300\\text{ K}, Q_1 = 3456\\text{ J}$), the work done by the gas in one cycle is:',
    options: ['$1728\\text{ J}$', '$3456\\text{ J}$', '$864\\text{ J}$', '$0$'],
  },
  'hk251-12': {
    lang: 'en',
    text: 'For the cycle in Question 10 ($\\gamma = 1.4$, end of isothermal expansion $V_2 = 20\\text{ L}$ at $T_1 = 600\\text{ K}$, cooling down to $T_2 = 300\\text{ K}$), the volume of the gas at the end of the adiabatic expansion is:',
    options: ['$40\\text{ L}$', '$56.6\\text{ L}$', '$80\\text{ L}$', '$113.1\\text{ L}$'],
  },
  'hk251-13': {
    lang: 'en',
    text: '$1\\text{ kg}$ of water at $0^\\circ\\text{C}$ is mixed with $1\\text{ kg}$ of water at $100^\\circ\\text{C}$ in a thermally insulated container. The specific heat capacity of water is $4185\\text{ J/(kg}\\cdot\\text{K)}$. The entropy change of the system is:',
    options: ['$0$', '$-101\\text{ J/K}$', '$101\\text{ J/K}$', '$704\\text{ J/K}$'],
  },
  'hk251-14': {
    lang: 'en',
    text: 'Which of the following statements is **false**?',
    options: [
      'As the temperature increases, the most probable speed of gas molecules decreases.',
      'At the same temperature, gas molecules with a smaller molar mass have a higher root-mean-square speed.',
      'The average translational kinetic energy of an ideal gas molecule depends only on temperature.',
      'At constant temperature, the pressure of an ideal gas is directly proportional to the molecular number density.',
    ],
  },
  'hk251-15': {
    lang: 'en',
    text: 'Two small identical metal spheres carry charges $q_1 = +6\\text{ }\\mu\\text{C}$ and $q_2 = -2\\text{ }\\mu\\text{C}$. They are brought into contact, then separated and placed $10\\text{ cm}$ apart in air. The electrostatic force between them is:',
    options: [
      '$3.6\\text{ N}$, repulsive',
      '$10.8\\text{ N}$, attractive',
      '$3.6\\text{ N}$, attractive',
      '$14.4\\text{ N}$, repulsive',
    ],
  },
  'hk251-16': {
    lang: 'en',
    text: 'A thin wire is bent into a semicircle of radius $R = 10\\text{ cm}$ and uniformly charged with a total charge $Q = 3.14\\text{ nC}$. The electric field magnitude at the center of the semicircle is:',
    options: ['$900\\text{ V/m}$', '$2826\\text{ V/m}$', '$1800\\text{ V/m}$', '$0$'],
  },
  'hk251-17': {
    lang: 'en',
    text: 'The work done by the electric force when moving a charge $q = 5\\text{ }\\mu\\text{C}$ between two points on the same equipotential surface at potential $200\\text{ V}$ is:',
    options: ['$10^{-3}\\text{ J}$', '$0$', '$-10^{-3}\\text{ J}$', '$4 \\cdot 10^{-5}\\text{ J}$'],
  },
  'hk251-18': {
    lang: 'en',
    text: 'In a uniform electric field $\\vec{E}$ directed along the positive $Ox$-axis with magnitude $500\\text{ V/m}$, the potential difference $V_A - V_B$ between two points $A(0, 0)$ and $B(0.2, 0.3)$ (coordinates in $\\text{m}$) is:',
    options: ['$-100\\text{ V}$', '$150\\text{ V}$', '$180\\text{ V}$', '$100\\text{ V}$'],
  },
  'hk251-19': {
    lang: 'en',
    text: 'An insulating sphere of radius $R$ is uniformly charged throughout its entire volume. The ratio of the electric field magnitude at a distance $R/2$ from the center to that at a distance $2R$ from the center is:',
    options: ['$1/2$', '$4$', '$2$', '$1$'],
  },
  'hk251-20': {
    lang: 'en',
    text: 'An electron is accelerated from rest through a potential difference of $500\\text{ V}$. The final speed of the electron is:',
    options: [
      '$1.33 \\cdot 10^7\\text{ m/s}$',
      '$1.76 \\cdot 10^{14}\\text{ m/s}$',
      '$3.1 \\cdot 10^5\\text{ m/s}$',
      '$9.4 \\cdot 10^6\\text{ m/s}$',
    ],
  },
  'hk251-21': {
    lang: 'en',
    text: 'Two metal spheres of radii $R_1 = 1\\text{ cm}$ and $R_2 = 3\\text{ cm}$ are placed very far apart and connected by a thin conducting wire. The total charge of the system is $8\\text{ nC}$. The charge on the smaller sphere is:',
    options: ['$4\\text{ nC}$', '$6\\text{ nC}$', '$2\\text{ nC}$', '$2.67\\text{ nC}$'],
  },
  'hk251-22': {
    lang: 'en',
    text: 'Which of the following statements about electrostatic field lines is **correct**?',
    options: [
      'Electric field lines are closed loops.',
      'A positive charge always moves along an electric field line.',
      'Electric field lines are parallel to equipotential surfaces.',
      'Electric field lines never intersect each other.',
    ],
  },
  'hk251-23': {
    lang: 'en',
    text: 'A thin rod of length $L = 20\\text{ cm}$ is uniformly charged with total charge $Q = +4\\text{ nC}$. Point $P$ lies along the line of the rod at a distance $b = 10\\text{ cm}$ from the near end. The electric field magnitude at $P$ is:',
    options: ['$3600\\text{ V/m}$', '$1200\\text{ V/m}$', '$900\\text{ V/m}$', '$400\\text{ V/m}$'],
  },
  'hk251-24': {
    lang: 'en',
    text: 'For the charged rod in Question 23 ($L = 20\\text{ cm}, Q = +4\\text{ nC}, b = 10\\text{ cm}$), the electric potential at $P$ (taking $V_\\infty = 0$) is:',
    options: ['$120\\text{ V}$', '$360\\text{ V}$', '$198\\text{ V}$', '$240\\text{ V}$'],
  },
  'hk251-25': {
    lang: 'en',
    text: 'An insulating sphere of radius $5\\text{ cm}$ is uniformly charged throughout its volume with total charge $+5\\text{ nC}$. The electric field magnitude at a distance of $2.5\\text{ cm}$ from the center is:',
    options: ['$18000\\text{ V/m}$', '$72000\\text{ V/m}$', '$0$', '$9000\\text{ V/m}$'],
  },
  'hk251-26': {
    lang: 'en',
    text: 'Two infinite parallel planes are uniformly charged with surface charge densities $+\\sigma$ and $-\\sigma$, where $\\sigma = 8.85 \\cdot 10^{-9}\\text{ C/m}^2$. The electric field magnitudes in the region between the planes and in the region outside are, respectively:',
    options: [
      '$1000\\text{ V/m}$ and $0$',
      '$500\\text{ V/m}$ and $500\\text{ V/m}$',
      '$0$ and $1000\\text{ V/m}$',
      '$2000\\text{ V/m}$ and $0$',
    ],
  },
  'hk251-27': {
    lang: 'en',
    text: 'An electron moves from a point at electric potential $100\\text{ V}$ to a point at $-200\\text{ V}$. The work done by the electric field on the electron is:',
    options: [
      '$4.8 \\cdot 10^{-17}\\text{ J}$',
      '$-4.8 \\cdot 10^{-17}\\text{ J}$',
      '$-1.6 \\cdot 10^{-17}\\text{ J}$',
      '$3.2 \\cdot 10^{-17}\\text{ J}$',
    ],
  },
  'hk251-28': {
    lang: 'en',
    text: 'Two long straight parallel wires separated by $20\\text{ cm}$ carry opposite currents of equal magnitude $10\\text{ A}$. The magnetic field at the midpoint between the two wires is:',
    options: ['$2 \\cdot 10^{-5}\\text{ T}$', '$4 \\cdot 10^{-5}\\text{ T}$', '$0$', '$10^{-5}\\text{ T}$'],
  },
  'hk251-29': {
    lang: 'en',
    text: 'A square loop of side $10\\text{ cm}$ carries a current of $5\\text{ A}$. The magnetic field at the center of the loop is:',
    options: [
      '$5.66 \\cdot 10^{-5}\\text{ T}$',
      '$4 \\cdot 10^{-5}\\text{ T}$',
      '$2.83 \\cdot 10^{-5}\\text{ T}$',
      '$8 \\cdot 10^{-5}\\text{ T}$',
    ],
  },
  'hk251-30': {
    lang: 'en',
    text: 'A wire is bent into a single circular loop carrying a current $I$, producing a magnetic field $B_0$ at its center. If the same wire is rewound into a tight circular coil of $2$ turns carrying the same current $I$, the magnetic field at the center is:',
    options: ['$2B_0$', '$B_0$', '$B_0/2$', '$4B_0$'],
  },
  'hk251-31': {
    lang: 'en',
    text: 'An $\\alpha$ particle ($m_\\alpha = 4m_p, q_\\alpha = 2e$) and a proton have the same kinetic energy and enter the same uniform magnetic field perpendicular to the magnetic field lines. The ratio of their orbital radii $R_\\alpha / R_p$ is:',
    options: ['$2$', '$1/2$', '$1$', '$\\sqrt{2}$'],
  },
  'hk251-32': {
    lang: 'en',
    text: 'A charged particle enters a uniform magnetic field with its velocity making an angle of $60^\\circ$ with the magnetic field lines. Neglecting gravity, the trajectory of the particle is:',
    options: ['a circle', 'a straight line', 'a helix', 'a parabola'],
  },
  'hk251-33': {
    lang: 'en',
    text: 'A closed planar current-carrying loop is placed in a uniform magnetic field. Which of the following statements is **correct**?',
    options: [
      'The net magnetic force on the loop is $0$, while the magnetic torque may be nonzero.',
      'Both the net magnetic force and the magnetic torque on the loop are always $0$.',
      'The net magnetic force on the loop is always nonzero.',
      'The magnetic torque is maximum when the normal to the loop is parallel to the magnetic field lines.',
    ],
  },
  'hk251-34': {
    lang: 'en',
    text: 'In a velocity selector, a uniform electric field $E = 10^4\\text{ V/m}$ and a uniform magnetic field $B = 0.02\\text{ T}$ are perpendicular to each other and both perpendicular to the particle velocity. A charged particle passes straight through the selector when its speed is:',
    options: ['$200\\text{ m/s}$', '$5 \\cdot 10^5\\text{ m/s}$', '$2 \\cdot 10^6\\text{ m/s}$', '$5 \\cdot 10^3\\text{ m/s}$'],
  },
  'hk251-35': {
    lang: 'en',
    text: 'A solenoid of length $40\\text{ cm}$ carries a current of $2\\text{ A}$, and the magnetic field inside it is $6.28 \\cdot 10^{-3}\\text{ T}$. The number of turns of the solenoid is:',
    options: ['$500$', '$2000$', '$100$', '$1000$'],
  },
  'hk251-36': {
    lang: 'en',
    text: 'A long coaxial cable consists of a solid cylindrical core of radius $a = 1\\text{ cm}$ carrying a current $I = 5\\text{ A}$ uniformly distributed over its cross-section, and a thin coaxial cylindrical shell of radius $b = 3\\text{ cm}$ carrying an equal current $I$ in the opposite direction. The magnetic field at a distance of $0.5\\text{ cm}$ from the axis is:',
    options: ['$10^{-4}\\text{ T}$', '$2.5 \\cdot 10^{-5}\\text{ T}$', '$5 \\cdot 10^{-5}\\text{ T}$', '$0$'],
  },
  'hk251-37': {
    lang: 'en',
    text: 'For the coaxial cable in Question 36, the magnetic field at a distance of $5\\text{ cm}$ from the axis is:',
    options: ['$2 \\cdot 10^{-5}\\text{ T}$', '$10^{-5}\\text{ T}$', '$3.33 \\cdot 10^{-5}\\text{ T}$', '$0$'],
  },
  'hk251-38': {
    lang: 'en',
    text: 'For the coaxial cable in Question 36 ($a = 1\\text{ cm}, b = 3\\text{ cm}, I = 5\\text{ A}$), the magnetic flux through a rectangular surface of length $1\\text{ m}$ lying in a plane containing the axis, bounded between $r = a$ and $r = b$, is:',
    options: [
      '$1.10 \\cdot 10^{-6}\\text{ Wb}$',
      '$2.2 \\cdot 10^{-6}\\text{ Wb}$',
      '$5.5 \\cdot 10^{-7}\\text{ Wb}$',
      '$0$',
    ],
  },
  'hk251-39': {
    lang: 'en',
    text: 'An electron moves with a speed of $2 \\cdot 10^6\\text{ m/s}$ perpendicular to a uniform magnetic field $B = 0.05\\text{ T}$. The magnitude of the Lorentz force acting on the electron is:',
    options: [
      '$3.2 \\cdot 10^{-14}\\text{ N}$',
      '$1.6 \\cdot 10^{-14}\\text{ N}$',
      '$1.6 \\cdot 10^{-15}\\text{ N}$',
      '$0$',
    ],
  },
  'hk251-40': {
    lang: 'en',
    text: 'A circular loop of radius $5\\text{ cm}$ carrying a current of $2\\text{ A}$ is placed in a uniform magnetic field $B = 0.4\\text{ T}$. The maximum magnetic torque acting on the loop is:',
    options: [
      '$3.14 \\cdot 10^{-3}\\text{ N}\\cdot\\text{m}$',
      '$0$',
      '$1.26 \\cdot 10^{-2}\\text{ N}\\cdot\\text{m}$',
      '$6.28 \\cdot 10^{-3}\\text{ N}\\cdot\\text{m}$',
    ],
  },

  // ===== EXAM 02: HK241 (40 questions) =====
  'hk241-1': {
    lang: 'en',
    text: 'The density of nitrogen gas ($\\text{N}_2$, $M = 28\\text{ g/mol}$) at $27^\\circ\\text{C}$ and a pressure of $1\\text{ atm}$ ($1.013 \\cdot 10^5\\text{ Pa}$) is:',
    options: ['$0.114\\text{ kg/m}^3$', '$1.29\\text{ kg/m}^3$', '$11.4\\text{ kg/m}^3$', '$1.14\\text{ kg/m}^3$'],
  },
  'hk241-2': {
    lang: 'en',
    text: 'The average translational kinetic energy of an ideal gas molecule at $127^\\circ\\text{C}$ is:',
    options: [
      '$8.28 \\cdot 10^{-21}\\text{ J}$',
      '$5.52 \\cdot 10^{-21}\\text{ J}$',
      '$1.38 \\cdot 10^{-20}\\text{ J}$',
      '$2.63 \\cdot 10^{-21}\\text{ J}$',
    ],
  },
  'hk241-3': {
    lang: 'en',
    text: '$0.5\\text{ mol}$ of an ideal gas is compressed isothermally at $300\\text{ K}$ from a volume of $20\\text{ L}$ to $5\\text{ L}$. The work done **on** the gas is:',
    options: ['$-1728\\text{ J}$', '$1728\\text{ J}$', '$0$', '$3456\\text{ J}$'],
  },
  'hk241-4': {
    lang: 'en',
    text: 'A diatomic ideal gas ($\\gamma = 1.4$) at $300\\text{ K}$ undergoes a reversible adiabatic compression that reduces its volume by a factor of $32$. The final temperature of the gas is:',
    options: ['$600\\text{ K}$', '$9600\\text{ K}$', '$1200\\text{ K}$', '$2400\\text{ K}$'],
  },
  'hk241-5': {
    lang: 'en',
    text: 'A gas absorbs $800\\text{ J}$ of heat and does $300\\text{ J}$ of work on its surroundings. The change in internal energy of the gas is:',
    options: ['$1100\\text{ J}$', '$500\\text{ J}$', '$-500\\text{ J}$', '$300\\text{ J}$'],
  },
  'hk241-6': {
    lang: 'en',
    text: 'For an ideal gas, which of the following statements is **correct**?',
    options: [
      'The molar heat capacity at constant volume of a monatomic gas is $C_V = \\dfrac{5}{2}R$.',
      'In an isothermal process, the heat capacity of the gas is $0$.',
      'The adiabatic index of a diatomic gas is $\\gamma = \\dfrac{5}{3}$.',
      'The difference between the molar heat capacities at constant pressure and constant volume is $C_p - C_V = R$.',
    ],
  },
  'hk241-7': {
    lang: 'en',
    text: 'In each cycle, a heat engine absorbs $2000\\text{ J}$ from a hot reservoir and exhausts $1400\\text{ J}$ to a cold reservoir. The engine executes $5$ cycles per second. The efficiency and power output of the engine are:',
    options: ['$30\\%;\\ 3000\\text{ W}$', '$70\\%;\\ 7000\\text{ W}$', '$30\\%;\\ 600\\text{ W}$', '$43\\%;\\ 3000\\text{ W}$'],
  },
  'hk241-8': {
    lang: 'en',
    text: '$1200\\text{ J}$ of heat is transferred directly from a thermal reservoir at $600\\text{ K}$ to a thermal reservoir at $300\\text{ K}$. The entropy change of the two-reservoir system is:',
    options: ['$0$', '$6\\text{ J/K}$', '$-2\\text{ J/K}$', '$2\\text{ J/K}$'],
  },
  'hk241-9': {
    lang: 'en',
    text: 'Which of the following statements is **false**?',
    options: [
      'The entropy of an isolated system never decreases.',
      'Heat cannot spontaneously flow from a colder body to a hotter body.',
      'It is possible to construct a heat engine that converts all absorbed heat into work in a cycle.',
      'The efficiency of a Carnot cycle depends only on the temperatures of the two thermal reservoirs.',
    ],
  },
  'hk241-10': {
    lang: 'en',
    text: 'Two moles of a monatomic ideal gas initially in state 1 ($p_1 = 10^5\\text{ Pa}, T_1 = 300\\text{ K}$) undergo the cycle: $1 \\to 2$ isothermal expansion to $V_2 = 2V_1$; $2 \\to 3$ isobaric compression back to volume $V_1$; $3 \\to 1$ isochoric process back to state 1. The work done by the gas in one cycle is:',
    options: ['$3456\\text{ J}$', '$963\\text{ J}$', '$2493\\text{ J}$', '$7196\\text{ J}$'],
  },
  'hk241-11': {
    lang: 'en',
    text: 'For the cycle in Question 10 ($A = 963\\text{ J}$), the efficiency of the cycle is:',
    options: ['$27.9\\%$', '$50\\%$', '$13.4\\%$', '$9.0\\%$'],
  },
  'hk241-12': {
    lang: 'en',
    text: 'For the cycle in Question 10 ($2\\text{ mol}$ of monatomic gas), the entropy change of the gas during process $2 \\to 3$ (isobaric compression from $T_2 = 300\\text{ K}$ to $T_3 = 150\\text{ K}$) is:',
    options: ['$28.8\\text{ J/K}$', '$-17.3\\text{ J/K}$', '$0$', '$-28.8\\text{ J/K}$'],
  },
  'hk241-13': {
    lang: 'en',
    text: 'One mole of a monatomic ideal gas expands adiabatically, with its temperature dropping from $400\\text{ K}$ to $300\\text{ K}$. The work done by the gas is:',
    options: ['$1246.5\\text{ J}$', '$-1246.5\\text{ J}$', '$2077.5\\text{ J}$', '$0$'],
  },
  'hk241-14': {
    lang: 'en',
    text: 'A monatomic ideal gas expands isobarically. The ratio of the work done by the gas to the heat absorbed by the gas is:',
    options: ['$60\\%$', '$40\\%$', '$28.6\\%$', '$100\\%$'],
  },
  'hk241-15': {
    lang: 'en',
    text: 'Three equal point charges $q = 1\\text{ }\\mu\\text{C}$ are placed at the three vertices of an equilateral triangle of side $10\\text{ cm}$ in air. The magnitude of the net electric force acting on each charge is:',
    options: ['$0.9\\text{ N}$', '$1.8\\text{ N}$', '$1.56\\text{ N}$', '$0$'],
  },
  'hk241-16': {
    lang: 'en',
    text: 'A circular ring of radius $10\\text{ cm}$ is uniformly charged with a total charge of $10^{-8}\\text{ C}$. The electric field magnitude at a point on the axis of the ring, $10\\text{ cm}$ from the center, is:',
    options: ['$9000\\text{ V/m}$', '$3182\\text{ V/m}$', '$4500\\text{ V/m}$', '$0$'],
  },
  'hk241-17': {
    lang: 'en',
    text: 'An infinite plane is uniformly charged with surface charge density $\\sigma = 1.77 \\cdot 10^{-8}\\text{ C/m}^2$. The electric field magnitude produced by the plane is:',
    options: ['$2000\\text{ V/m}$', '$500\\text{ V/m}$', '$1000\\text{ V/m}$', '$100\\text{ V/m}$'],
  },
  'hk241-18': {
    lang: 'en',
    text: 'Between two parallel metal plates separated by $5\\text{ mm}$, there is a uniform electric field $E = 2 \\cdot 10^4\\text{ V/m}$. An electron leaves the negative plate with negligible initial speed. The kinetic energy of the electron when it reaches the positive plate is:',
    options: [
      '$1.6 \\cdot 10^{-17}\\text{ J}$',
      '$1.6 \\cdot 10^{-19}\\text{ J}$',
      '$3.2 \\cdot 10^{-17}\\text{ J}$',
      '$8 \\cdot 10^{-18}\\text{ J}$',
    ],
  },
  'hk241-19': {
    lang: 'en',
    text: 'Four point charges $+q, +q, +q, -q$ with $q = 2\\text{ nC}$ are placed at the four vertices of a square of side $20\\text{ cm}$. The electric potential at the center of the square is:',
    options: ['$127\\text{ V}$', '$509\\text{ V}$', '$0$', '$255\\text{ V}$'],
  },
  'hk241-20': {
    lang: 'en',
    text: 'A closed spherical surface encloses two charges $q_1 = +3\\text{ nC}$ and $q_2 = -5\\text{ nC}$, while a charge $q_3 = +4\\text{ nC}$ lies outside the spherical surface. The electric flux through the spherical surface is:',
    options: ['$-226\\text{ V}\\cdot\\text{m}$', '$226\\text{ V}\\cdot\\text{m}$', '$791\\text{ V}\\cdot\\text{m}$', '$0$'],
  },
  'hk241-21': {
    lang: 'en',
    text: 'A point charge $q = +2\\text{ }\\mu\\text{C}$ is placed at the center of an initially uncharged thick metallic spherical shell. At electrostatic equilibrium, the charges on the inner surface and outer surface of the shell are, respectively:',
    options: ['$0$ and $0$', '$-2\\text{ }\\mu\\text{C}$ and $+2\\text{ }\\mu\\text{C}$', '$+2\\text{ }\\mu\\text{C}$ and $-2\\text{ }\\mu\\text{C}$', '$-2\\text{ }\\mu\\text{C}$ and $0$'],
  },
  'hk241-22': {
    lang: 'en',
    text: 'The electrostatic potential energy of interaction between two point charges $q_1 = +3\\text{ }\\mu\\text{C}$ and $q_2 = -4\\text{ }\\mu\\text{C}$ separated by $20\\text{ cm}$ in air is:',
    options: ['$-0.54\\text{ J}$', '$0.54\\text{ J}$', '$-2.7\\text{ J}$', '$-0.108\\text{ J}$'],
  },
  'hk241-23': {
    lang: 'en',
    text: 'A metal sphere of radius $R_1 = 5\\text{ cm}$ carrying charge $q_1 = +4\\text{ nC}$ is placed concentrically inside a thin metallic spherical shell of radius $R_2 = 10\\text{ cm}$ carrying charge $q_2 = -6\\text{ nC}$. The electric field magnitude at a distance of $8\\text{ cm}$ from the center is:',
    options: ['$0$', '$800\\text{ V/m}$', '$5625\\text{ V/m}$', '$2250\\text{ V/m}$'],
  },
  'hk241-24': {
    lang: 'en',
    text: 'For the system in Question 23 ($R_1 = 5\\text{ cm}, q_1 = +4\\text{ nC}; R_2 = 10\\text{ cm}, q_2 = -6\\text{ nC}$), the electric potential of the inner sphere (taking $V_\\infty = 0$) is:',
    options: ['$-180\\text{ V}$', '$720\\text{ V}$', '$360\\text{ V}$', '$180\\text{ V}$'],
  },
  'hk241-25': {
    lang: 'en',
    text: 'For the system in Question 23, the electric field at a distance of $15\\text{ cm}$ from the center is:',
    options: [
      '$800\\text{ V/m}$, directed away from the center',
      '$800\\text{ V/m}$, directed toward the center',
      '$1600\\text{ V/m}$, directed toward the center',
      '$0$',
    ],
  },
  'hk241-26': {
    lang: 'en',
    text: 'At a point $M$ located $20\\text{ cm}$ from a point charge, the electric potential is $450\\text{ V}$ (taking $V_\\infty = 0$). The electric field magnitude at $M$ is:',
    options: ['$90\\text{ V/m}$', '$450\\text{ V/m}$', '$2250\\text{ V/m}$', '$4500\\text{ V/m}$'],
  },
  'hk241-27': {
    lang: 'en',
    text: 'An isolated metal sphere of radius $10\\text{ cm}$ in air is at an electric potential of $900\\text{ V}$. The surface charge density on the sphere is:',
    options: [
      '$7.96 \\cdot 10^{-8}\\text{ C/m}^2$',
      '$10^{-8}\\text{ C/m}^2$',
      '$7.96 \\cdot 10^{-7}\\text{ C/m}^2$',
      '$3.98 \\cdot 10^{-8}\\text{ C/m}^2$',
    ],
  },
  'hk241-28': {
    lang: 'en',
    text: 'A straight wire segment of length $10\\text{ cm}$ carries a current of $10\\text{ A}$. The magnetic field at a point on the perpendicular bisector of the segment, $5\\text{ cm}$ away from the wire, is:',
    options: [
      '$4 \\cdot 10^{-5}\\text{ T}$',
      '$2.83 \\cdot 10^{-5}\\text{ T}$',
      '$1.41 \\cdot 10^{-5}\\text{ T}$',
      '$2 \\cdot 10^{-5}\\text{ T}$',
    ],
  },
  'hk241-29': {
    lang: 'en',
    text: 'A wire consists of two long straight segments joined by a semicircle of center $O$ and radius $R = 2\\text{ cm}$, with both straight segments lying along the extended diameter passing through $O$ (as shown). The current in the wire is $I = 4\\text{ A}$. The magnetic field at $O$ is:',
    options: [
      '$3.14 \\cdot 10^{-5}\\text{ T}$',
      '$1.26 \\cdot 10^{-4}\\text{ T}$',
      '$6.28 \\cdot 10^{-5}\\text{ T}$',
      '$4 \\cdot 10^{-5}\\text{ T}$',
    ],
  },
  'hk241-30': {
    lang: 'en',
    text: 'A toroidal coil consists of $500$ turns carrying a current of $2\\text{ A}$. The magnetic field inside the toroid at a point located $10\\text{ cm}$ from the center of the toroid is:',
    options: ['$2 \\cdot 10^{-3}\\text{ T}$', '$6.28 \\cdot 10^{-3}\\text{ T}$', '$10^{-3}\\text{ T}$', '$0$'],
  },
  'hk241-31': {
    lang: 'en',
    text: 'A proton moves with a velocity of $2 \\cdot 10^5\\text{ m/s}$ along the positive $Ox$-axis in a uniform magnetic field $B = 0.5\\text{ T}$ directed along the positive $Oz$-axis. The Lorentz force acting on the proton is:',
    options: [
      '$1.6 \\cdot 10^{-14}\\text{ N}$, along $+Oy$',
      '$1.6 \\cdot 10^{-14}\\text{ N}$, along $-Oy$',
      '$3.2 \\cdot 10^{-14}\\text{ N}$, along $-Oy$',
      '$1.6 \\cdot 10^{-14}\\text{ N}$, along $-Oz$',
    ],
  },
  'hk241-32': {
    lang: 'en',
    text: 'An electron moves in a circular orbit in a uniform magnetic field $B = 10^{-3}\\text{ T}$. The orbital period of the electron is:',
    options: [
      '$5.69 \\cdot 10^{-9}\\text{ s}$',
      '$3.57 \\cdot 10^{-11}\\text{ s}$',
      'depends on the electron speed',
      '$3.57 \\cdot 10^{-8}\\text{ s}$',
    ],
  },
  'hk241-33': {
    lang: 'en',
    text: 'A long solid cylindrical conductor of radius $4\\text{ cm}$ carries a current of $8\\text{ A}$ uniformly distributed over its cross-section. The magnetic field inside the wire at a distance of $2\\text{ cm}$ from the axis is:',
    options: ['$8 \\cdot 10^{-5}\\text{ T}$', '$4 \\cdot 10^{-5}\\text{ T}$', '$2 \\cdot 10^{-5}\\text{ T}$', '$0$'],
  },
  'hk241-34': {
    lang: 'en',
    text: 'A flat square loop of side $10\\text{ cm}$ is placed in a uniform magnetic field $B = 0.2\\text{ T}$ such that the normal to the loop makes an angle of $60^\\circ$ with the magnetic field lines. The magnetic flux through the loop is:',
    options: ['$1.73 \\cdot 10^{-3}\\text{ Wb}$', '$2 \\cdot 10^{-3}\\text{ Wb}$', '$0$', '$10^{-3}\\text{ Wb}$'],
  },
  'hk241-35': {
    lang: 'en',
    text: 'A coil of $50$ turns, each of area $4\\text{ cm}^2$, carries a current of $0.5\\text{ A}$ and is placed in a uniform magnetic field $B = 0.1\\text{ T}$ such that the plane of the coil is parallel to the magnetic field lines. The magnetic torque acting on the coil is:',
    options: ['$10^{-3}\\text{ N}\\cdot\\text{m}$', '$0$', '$2 \\cdot 10^{-3}\\text{ N}\\cdot\\text{m}$', '$5 \\cdot 10^{-4}\\text{ N}\\cdot\\text{m}$'],
  },
  'hk241-36': {
    lang: 'en',
    text: 'A proton is accelerated from rest through a potential difference $U = 2000\\text{ V}$ and then enters a uniform magnetic field $B = 0.1\\text{ T}$ perpendicular to the magnetic field lines. The orbital radius of the proton is:',
    options: ['$9.14\\text{ cm}$', '$4.57\\text{ cm}$', '$6.46\\text{ cm}$', '$0.646\\text{ cm}$'],
  },
  'hk241-37': {
    lang: 'en',
    text: 'If the proton in Question 36 is replaced by an $\\alpha$ particle ($m_\\alpha = 4m_p, q_\\alpha = 2e$) accelerated through the same potential difference $U$ and entering the same magnetic field $B$, the orbital radius of the $\\alpha$ particle is:',
    options: ['$6.46\\text{ cm}$', '$12.9\\text{ cm}$', '$3.23\\text{ cm}$', '$9.14\\text{ cm}$'],
  },
  'hk241-38': {
    lang: 'en',
    text: 'The circular orbital period of a proton in a uniform magnetic field $B = 0.1\\text{ T}$ is:',
    options: [
      '$6.56 \\cdot 10^{-7}\\text{ s}$',
      '$1.04 \\cdot 10^{-7}\\text{ s}$',
      '$3.28 \\cdot 10^{-7}\\text{ s}$',
      '$1.31 \\cdot 10^{-6}\\text{ s}$',
    ],
  },
  'hk241-39': {
    lang: 'en',
    text: 'A long straight wire carries a current of $10\\text{ A}$. An electron moves parallel to the wire in the same direction as the current, at a distance of $5\\text{ cm}$ from the wire, with a speed of $10^6\\text{ m/s}$. The magnetic force acting on the electron is:',
    options: [
      '$6.4 \\cdot 10^{-18}\\text{ N}$, attractive toward the wire',
      '$6.4 \\cdot 10^{-18}\\text{ N}$, repulsive away from the wire',
      '$3.2 \\cdot 10^{-18}\\text{ N}$, repulsive away from the wire',
      '$0$',
    ],
  },
  'hk241-40': {
    lang: 'en',
    text: 'A coil of $50$ turns, each of area $4\\text{ cm}^2$, carries a current of $0.5\\text{ A}$. The magnitude of the magnetic moment of the coil is:',
    options: ['$0.1\\text{ A}\\cdot\\text{m}^2$', '$10^{-3}\\text{ A}\\cdot\\text{m}^2$', '$0.02\\text{ A}\\cdot\\text{m}^2$', '$0.01\\text{ A}\\cdot\\text{m}^2$'],
  },

  // ===== EXAM 03: CURATED (20 questions) =====
  'cur-1': {
    lang: 'en',
    text: '(HK221 Session 1) Two thermally insulated vessels are connected by a pipe with a valve, initially closed. Vessel I of volume $V_1$ contains a gas at temperature $T_1 = 400\\text{ K}$ and pressure $p_1 = 10^5\\text{ Pa}$. Vessel II of volume $V_2 = 2V_1$ contains the same gas at temperature $T_2 = 500\\text{ K}$ and pressure $p_2 = p_1/4$. The valve is opened so that the gases mix until equilibrium is reached. The final temperature of the gas system is:',
    options: ['$461.5\\text{ K}$', '$441\\text{ K}$', '$428.6\\text{ K}$', '$326\\text{ K}$'],
  },
  'cur-2': {
    lang: 'en',
    text: '(HK221 Session 1) Which of the following statements is **false**?',
    options: [
      'The First Law of Thermodynamics applies only to ideal gases.',
      'The Second Law of Thermodynamics can be broadly stated as: spontaneous heat transfer occurs in only one direction.',
      'A diatomic ideal gas molecule has 5 degrees of freedom.',
      'Among engines operating between the same hot and cold thermal reservoirs, the engine operating on a Carnot cycle has the highest efficiency.',
    ],
  },
  'cur-3': {
    lang: 'en',
    text: '(HK221 Session 1) A cycle (1-2-3-4) of $1\\text{ mol}$ of a diatomic ideal gas is shown on the $V\\text{–}T$ diagram in the figure. Given $T_1 = 100\\text{ K}, T_2 = 150\\text{ K}, T_3 = 300\\text{ K}, T_4 = 200\\text{ K}$. What thermal machine is this cycle for, and what is the work of the entire cycle?',
    options: [
      'Heat engine with $A = -415.5\\text{ J}$ (work received)',
      'Refrigerator with $A = -415.5\\text{ J}$',
      'All 3 answers are incorrect',
      'Refrigerator with $A = 415.5\\text{ J}$',
    ],
  },
  'cur-4': {
    lang: 'en',
    text: '(HK201 Session 1) An engine operates on a Stirling cycle with two isothermal processes ($3\\to 4$ and $1\\to 2$) and two isochoric processes ($2\\to 3$ and $4\\to 1$) as shown in the figure. Which of the following statements is **correct**?',
    options: [
      'The gas releases heat in processes $2\\to 3$ and $3\\to 4$.',
      'The entropy of the gas decreases in process $2\\to 3$.',
      'The gas absorbs heat in processes $3\\to 4$ and $4\\to 1$.',
      'The entropy of the gas increases in processes $3\\to 4$ and $2\\to 3$.',
    ],
  },
  'cur-5': {
    lang: 'en',
    text: '(HK191 Exam 1) An ideal heat engine operates on a Carnot cycle with a temperature difference of $100^\\circ\\text{C}$ between the two thermal reservoirs. The efficiency of the engine is $25\\%$. The hot reservoir temperature $T_1$ and cold reservoir temperature $T_2$ are:',
    options: [
      'Insufficient data to calculate.',
      '$T_1 = 400\\text{ K},\\ T_2 = 300\\text{ K}$.',
      '$T_1 = 400^\\circ\\text{C},\\ T_2 = 300^\\circ\\text{C}$.',
      'An efficiency of $25\\%$ does not exist with a $100^\\circ\\text{C}$ difference.',
    ],
  },
  'cur-6': {
    lang: 'en',
    text: '(HK201 Session 3) A heat engine operates on a rectangular cycle on a $p\\text{–}V$ diagram with $V_2 = 3V_1$ and $p_2 = 2p_1$. The working substance is a diatomic ideal gas ($i = 5$). The efficiency of the engine is:',
    options: ['$0.12$', 'Cannot be determined due to insufficient data', '$0.18$', '$0.05$'],
  },
  'cur-7': {
    lang: 'en',
    text: '(HK221 Session 1) A uniformly charged thin wire is bent into a semicircle of center $O$. The force exerted by the wire on a point charge $q$ placed at the center $O$ is $4\\text{ N}$. If half of the wire is cut off, the force acting on $q$ will be:',
    options: ['$2\\sqrt{2}\\text{ N}$', '$2\\text{ N}$', '$\\dfrac{1}{2\\sqrt{2}}\\text{ N}$', '$\\dfrac{1}{4}\\text{ N}$'],
  },
  'cur-8': {
    lang: 'en',
    text: '(HK221 Session 1) A positively charged metal object $A$ is brought into contact with an uncharged metal object $B$. Once stabilized, which of the following statements is **correct**?',
    options: [
      'Negative charges flow from $B$ to $A$, and the electric potential at every point on both objects is equal.',
      'Negative charges flow from $B$ to $A$, and the charges on both objects are equal.',
      'Positive charges flow from $A$ to $B$, and the charges on both objects are equal.',
      'Positive charges flow from $A$ to $B$, and the electric potential at every point on both objects is equal.',
    ],
  },
  'cur-9': {
    lang: 'en',
    text: '(HK221 Session 1) Observe Figure 1 and Figure 2 showing the electric field magnitude $E(r)$ as a function of distance $r$ from the center. Choose the **correct** answer:',
    options: [
      'Figure 2 represents an insulating sphere of radius $r\'$ uniformly charged throughout its entire volume.',
      'Figure 1 represents a circular disk of radius $r\'$ charged on its surface.',
      'Figure 1 represents a sphere of radius $r\'$ uniformly charged throughout its entire volume.',
      'Figure 2 represents a sphere of radius $r\'$ uniformly charged on its surface.',
    ],
  },
  'cur-10': {
    lang: 'en',
    text: '(HK221 Session 1) Consider an electric field directed toward the positive $x$-axis with magnitude given by $E = C x^3$, where $C$ is a constant. Then the electric potential $V$ (taking $V(0) = 0$) is given by:',
    options: ['$V = 3Cx^2$', '$V = -Cx^4/4$', '$V = -3Cx^2$', '$V = Cx^4/4$'],
  },
  'cur-11': {
    lang: 'en',
    text: '(HK201 Session 1) Consider two infinite planes carrying opposite charges with surface charge density $\\sigma$ ($\\sigma > 0$). A dielectric slab with dielectric constant $\\varepsilon$ is placed between the two planes. Then the bound charge density on the surfaces of the dielectric slab is:',
    options: [
      '$\\dfrac{\\varepsilon - 1}{\\varepsilon}\\sigma$',
      '$\\varepsilon(\\varepsilon - 1)\\sigma$',
      '$\\dfrac{\\sigma}{\\varepsilon(\\varepsilon - 1)}$',
      '$\\dfrac{\\varepsilon}{\\varepsilon - 1}\\sigma$',
    ],
  },
  'cur-12': {
    lang: 'en',
    text: '(HK201 Session 1) Consider an electric field region whose electric potential is given by $V = 3x^2 + 6y^2 - 3z^2$. Then the electric field vector $\\vec{E}$ is given by:',
    options: [
      '$\\vec{E} = x^3\\vec{i} + 2y^3\\vec{j} - z^3\\vec{k}$',
      '$\\vec{E} = -x^3\\vec{i} - 2y^3\\vec{j} + z^3\\vec{k}$',
      '$\\vec{E} = 6x\\vec{i} + 12y\\vec{j} - 6z\\vec{k}$',
      '$\\vec{E} = -6x\\vec{i} - 12y\\vec{j} + 6z\\vec{k}$',
    ],
  },
  'cur-13': {
    lang: 'en',
    text: '(HK201 Session 3) An air capacitor is charged with a charge $Q$ and then **disconnected from the power source**. A thick dielectric layer is inserted into the air gap between the capacitor plates. Which conclusion is **correct**?',
    options: [
      'The electric field inside the capacitor remains unchanged.',
      'The charge on the capacitor decreases.',
      'The charge on the capacitor increases.',
      'The potential difference across the capacitor plates decreases.',
    ],
  },
  'cur-14': {
    lang: 'en',
    text: '(HK221 Session 1) Choose the **correct** statement:',
    options: [
      'Magnetic field lines are closed curves, so the magnetic flux through any closed surface is always $0$.',
      'Magnetic field lines are open curves exiting from the north pole and entering at the south pole of a magnet.',
      'The magnetic flux through a closed surface is nonzero if that closed surface contains a magnet or a current.',
      'Inside a permanent magnet, there are no magnetic field lines.',
    ],
  },
  'cur-15': {
    lang: 'en',
    text: '(HK221 Session 1) Given a circular current loop of radius $200\\text{ cm}$, the magnetic field at its center is $8.0\\text{ }\\mu\\text{T}$. The magnetic moment of the loop (in $\\text{A}\\cdot\\text{m}^2$) is:',
    options: ['$300$', '$320$', '$30$', '$32$'],
  },
  'cur-16': {
    lang: 'en',
    text: '(HK201 Session 2) A long conducting cylinder of radius $R$ carries a current $I$. The current density $J$ is non-uniform and is a function of radius $r$, $J = br$, where $b$ is a constant. The circulation of the magnetic field vector $\\oint \\vec{B}\\cdot d\\vec{\\ell}$ around a circle of radius $r < R$ is:',
    options: [
      'Cannot be calculated in this case',
      '$\\dfrac{1}{3}\\mu_0 b \\cdot 2\\pi r^3$',
      '$\\mu_0 b \\cdot 2\\pi r^3$',
      '$\\mu_0 I \\dfrac{r^2}{R^2}$',
    ],
  },
  'cur-17': {
    lang: 'en',
    text: '(HK191 Exam 1) An electromagnet produces a uniform magnetic field of $2\\text{ T}$. A coil of $230$ turns, area $0.3\\text{ m}^2$, and resistance $30\\text{ }\\Omega$ is placed perpendicular to the magnetic field. The magnetic field is reduced uniformly to $0$ within $25\\text{ ms}$. The induced current in the coil has a value of:',
    options: ['$184\\text{ A}$', '$50\\text{ A}$', '$200\\text{ mA}$', '$8\\text{ mA}$'],
  },
  'cur-18': {
    lang: 'en',
    text: '(HK191 Exam 2) A coil has a self-inductance of $10\\text{ mH}$. The current through the coil varies with time as $I = I_{\\max}\\sin\\omega t$, with $I_{\\max} = 5\\text{ A}$ and $\\omega/(2\\pi) = 60\\text{ Hz}$. The self-induced emf in the coil is:',
    options: [
      '$\\varepsilon = -(18\\pi\\text{ V})\\cos(120\\pi t)$',
      '$\\varepsilon = -(24\\pi\\text{ V})\\cos(120\\pi t)$',
      '$\\varepsilon = -(6\\pi\\text{ V})\\cos(120\\pi t)$',
      '$\\varepsilon = -(42\\pi\\text{ V})\\cos(120\\pi t)$',
    ],
  },
  'cur-19': {
    lang: 'en',
    text: '(HK191 Exam 3) Inside a $90\\text{ mH}$ coil, the current varies with time as $I = t^2 - 6t\\text{ (A)}$. At what time is the self-induced emf in the coil equal to $0$?',
    options: ['$1\\text{ s}$', '$6\\text{ s}$', '$2\\text{ s}$', '$3\\text{ s}$'],
  },
  'cur-20': {
    lang: 'en',
    text: '(HK191 Exam 1) A uniform magnetic field points into the plane of the page. A charge moves in the plane of the figure along a clockwise spiral path with decreasing radius. A reasonable explanation is:',
    options: [
      'negative charge and decelerating motion.',
      'negative charge and accelerating motion.',
      'positive charge and decelerating motion.',
      'positive charge and accelerating motion.',
    ],
  },
};
