import type { BossKey } from './playground';
import { SENIOR_BANK } from './questions-senior';

/** [question, right answer, wrong answer, wrong answer, wrong answer]. The UI shuffles the answers. */
export type Entry = readonly [question: string, right: string, wrong1: string, wrong2: string, wrong3: string];

export interface Bilingual {
  en: Entry;
  es: Entry;
}

export interface QuizQuestion {
  q: string;
  /** The first answer is the right one. */
  a: readonly string[];
}

/** Boss Rush quiz bank: one topic per boss, every question in both languages. */
const BANK: Record<Exclude<BossKey, 'claudeCode'>, readonly Bilingual[]> = {
  // Software and Git
  mergeConflict: [
    {
      en: [
        'Which command creates a new branch and switches to it?',
        'git checkout -b',
        'git branch --delete',
        'git merge --abort',
        'git stash pop --index',
      ],
      es: [
        '¿Qué comando crea una rama nueva y se cambia a ella?',
        'git checkout -b',
        'git branch --delete',
        'git merge --abort',
        'git stash pop --index',
      ],
    },
    {
      en: [
        'What does HTTP status 404 mean?',
        'Not Found',
        'Unauthorized',
        'Internal Server Error',
        'Moved Permanently',
      ],
      es: [
        '¿Qué significa el código HTTP 404?',
        'No encontrado',
        'No autorizado',
        'Error interno del servidor',
        'Movido permanentemente',
      ],
    },
    {
      en: ['Which data structure is last in, first out (LIFO)?', 'Stack', 'Queue', 'Hash table', 'Graph'],
      es: [
        '¿Qué estructura de datos es “último en entrar, primero en salir” (LIFO)?',
        'Pila',
        'Cola',
        'Tabla hash',
        'Grafo',
      ],
    },
    {
      en: ['What is the time complexity of binary search on a sorted array?', 'O(log n)', 'O(1)', 'O(n)', 'O(n log n)'],
      es: [
        '¿Cuál es la complejidad de la búsqueda binaria en un arreglo ordenado?',
        'O(log n)',
        'O(1)',
        'O(n)',
        'O(n log n)',
      ],
    },
    {
      en: ['Which command shows the commit history?', 'git log', 'git push', 'git clone', 'git init'],
      es: ['¿Qué comando muestra el historial de commits?', 'git log', 'git push', 'git clone', 'git init'],
    },
    {
      en: [
        'In CI/CD, what does “CI” stand for?',
        'Continuous Integration',
        'Code Inspection',
        'Cloud Infrastructure',
        'Configuration Inventory',
      ],
      es: [
        'En CI/CD, ¿qué significa “CI”?',
        'Integración continua',
        'Inspección de código',
        'Infraestructura en la nube',
        'Inventario de configuración',
      ],
    },
    {
      en: [
        'Which HTTP method is idempotent and usually replaces a whole resource?',
        'PUT',
        'POST',
        'CONNECT',
        'OPTIONS',
      ],
      es: [
        '¿Qué método HTTP es idempotente y suele reemplazar un recurso completo?',
        'PUT',
        'POST',
        'CONNECT',
        'OPTIONS',
      ],
    },
    {
      en: [
        'What does JSON stand for?',
        'JavaScript Object Notation',
        'Java Standard Output Network',
        'JSON Serialized Object Node',
        'Joint Script Object Name',
      ],
      es: [
        '¿Qué significa JSON?',
        'JavaScript Object Notation',
        'Java Standard Output Network',
        'JSON Serialized Object Node',
        'Joint Script Object Name',
      ],
    },
    {
      en: [
        'Which command uploads your local commits to a remote?',
        'git push',
        'git pull --rebase',
        'git fetch',
        'git commit',
      ],
      es: [
        '¿Qué comando sube tus commits locales a un remoto?',
        'git push',
        'git pull --rebase',
        'git fetch',
        'git commit',
      ],
    },
    {
      en: [
        'Which command downloads remote changes without merging them?',
        'git fetch',
        'git pull',
        'git push',
        'git merge',
      ],
      es: [
        '¿Qué comando descarga los cambios remotos sin fusionarlos?',
        'git fetch',
        'git pull',
        'git push',
        'git merge',
      ],
    },
    {
      en: [
        'What does git stash do?',
        'Puts uncommitted changes aside for later',
        'Deletes the last commit and all its changes',
        'Creates a tag',
        'Renames the branch',
      ],
      es: [
        '¿Qué hace git stash?',
        'Guarda los cambios sin commit para luego',
        'Borra el último commit y todos sus cambios',
        'Crea un tag',
        'Renombra la rama',
      ],
    },
    {
      en: [
        'What does git revert do?',
        'Adds a new commit that undoes an earlier one',
        'Deletes a branch',
        'Erases the whole history',
        'Pushes to the remote',
      ],
      es: [
        '¿Qué hace git revert?',
        'Crea un commit nuevo que deshace uno anterior',
        'Borra una rama',
        'Borra todo el historial',
        'Sube los cambios al remoto',
      ],
    },
    {
      en: [
        'What does git rebase do?',
        'Replays commits on top of another base',
        'Deletes remote branches',
        'Creates a new repository',
        'Shows the staged diff',
      ],
      es: [
        '¿Qué hace git rebase?',
        'Reaplica commits sobre otra base',
        'Borra ramas remotas',
        'Crea un repositorio nuevo',
        'Muestra el diff preparado',
      ],
    },
    {
      en: [
        'Which command unstages a file without losing your changes?',
        'git restore --staged',
        'git commit --amend',
        'git push --force-with-lease',
        'git clean -f',
      ],
      es: [
        '¿Qué comando saca un archivo del staging sin perder tus cambios?',
        'git restore --staged',
        'git commit --amend',
        'git push --force-with-lease',
        'git clean -f',
      ],
    },
    {
      en: [
        'What does HTTP status 500 mean?',
        'Internal Server Error',
        'Not Found',
        'Bad Request',
        'HTTP Version Not Supported',
      ],
      es: [
        '¿Qué significa el código HTTP 500?',
        'Error interno del servidor',
        'No encontrado',
        'Solicitud incorrecta',
        'Versión de HTTP no soportada',
      ],
    },
    {
      en: [
        'What does HTTP status 429 mean?',
        'Too Many Requests',
        'Payment Required',
        'Conflict',
        'Proxy Authentication Required',
      ],
      es: [
        '¿Qué significa el código HTTP 429?',
        'Demasiadas solicitudes',
        'Pago requerido',
        'Conflicto',
        'Se requiere autenticación del proxy',
      ],
    },
    {
      en: [
        'What does HTTP status 401 mean?',
        'Unauthorized',
        'Precondition Failed',
        'Unsupported Media Type',
        'Gateway Timeout',
      ],
      es: [
        '¿Qué significa el código HTTP 401?',
        'No autorizado',
        'Falló la precondición',
        'Tipo de medio no soportado',
        'Tiempo de espera del gateway',
      ],
    },
    {
      en: ['Which HTTP method should only read data, never change it?', 'GET', 'POST', 'DELETE', 'PATCH'],
      es: ['¿Qué método HTTP solo debe leer datos, sin cambiarlos?', 'GET', 'POST', 'DELETE', 'PATCH'],
    },
    {
      en: ['Which data structure is first in, first out (FIFO)?', 'Queue', 'Stack', 'Tree', 'Set'],
      es: [
        '¿Qué estructura de datos es “primero en entrar, primero en salir” (FIFO)?',
        'Cola',
        'Pila',
        'Árbol',
        'Conjunto',
      ],
    },
    {
      en: ['What is the average lookup time in a hash table?', 'O(1)', 'O(n²)', 'O(log n)', 'O(n log n)'],
      es: ['¿Cuál es el tiempo promedio de búsqueda en una tabla hash?', 'O(1)', 'O(n²)', 'O(log n)', 'O(n log n)'],
    },
    {
      en: ['What is the worst-case time complexity of quicksort?', 'O(n²)', 'O(n log n)', 'O(n)', 'O(log n)'],
      es: ['¿Cuál es la complejidad de quicksort en el peor caso?', 'O(n²)', 'O(n log n)', 'O(n)', 'O(log n)'],
    },
    {
      en: ['Which of these grows fastest as n grows?', 'O(2ⁿ)', 'O(n²)', 'O(n log n)', 'O(n)'],
      es: ['¿Cuál de estas crece más rápido cuando n crece?', 'O(2ⁿ)', 'O(n²)', 'O(n log n)', 'O(n)'],
    },
    {
      en: ['Which SQL keyword removes duplicate rows from a result?', 'DISTINCT', 'HAVING', 'LIMIT', 'ORDER BY'],
      es: ['¿Qué palabra de SQL quita las filas repetidas de un resultado?', 'DISTINCT', 'HAVING', 'LIMIT', 'ORDER BY'],
    },
    {
      en: ['Which SQL clause filters groups after GROUP BY?', 'HAVING', 'WHERE', 'LIMIT', 'ORDER BY'],
      es: ['¿Qué cláusula de SQL filtra grupos después de GROUP BY?', 'HAVING', 'WHERE', 'LIMIT', 'ORDER BY'],
    },
    {
      en: [
        'What does SQL stand for?',
        'Structured Query Language',
        'Simple Question Language',
        'Sequential Query Logic',
        'Standard Quick Lookup Language',
      ],
      es: [
        '¿Qué significa SQL?',
        'Structured Query Language',
        'Simple Question Language',
        'Sequential Query Logic',
        'Standard Quick Lookup Language',
      ],
    },
    {
      en: [
        'What is a primary key?',
        'A column that uniquely identifies each row',
        'An encrypted password',
        'The first table in a database',
        'An index on every column',
      ],
      es: [
        '¿Qué es una llave primaria?',
        'Una columna única que identifica cada fila',
        'Una contraseña cifrada',
        'La primera tabla de la base',
        'Un índice en todas las columnas',
      ],
    },
    {
      en: ['Which port does HTTPS use by default?', '443', '80', '22', '8080'],
      es: ['¿Qué puerto usa HTTPS por defecto?', '443', '80', '22', '8080'],
    },
    {
      en: ['Which port does SSH use by default?', '22', '21', '25', '443'],
      es: ['¿Qué puerto usa SSH por defecto?', '22', '21', '25', '443'],
    },
    {
      en: [
        'What does DNS do?',
        'Turns domain names into IP addresses',
        'Encrypts web traffic',
        'Assigns MAC addresses',
        'Compresses web pages',
      ],
      es: [
        '¿Qué hace el DNS?',
        'Traduce nombres de dominio a direcciones IP',
        'Cifra el tráfico web',
        'Asigna direcciones MAC',
        'Comprime páginas web',
      ],
    },
    {
      en: ['In JavaScript, what does typeof null return?', '"object"', '"null"', '"undefined"', '"number"'],
      es: ['En JavaScript, ¿qué devuelve typeof null?', '"object"', '"null"', '"undefined"', '"number"'],
    },
    {
      en: [
        'In JavaScript, what does const guarantee?',
        'The variable cannot be reassigned',
        'The value is deeply immutable',
        'The variable is global',
        'The value is always a number or string',
      ],
      es: [
        'En JavaScript, ¿qué garantiza const?',
        'Que la variable no se puede reasignar',
        'Que el valor es inmutable por completo',
        'Que la variable es global',
        'Que el valor siempre es número o texto',
      ],
    },
    {
      en: ['Which language runs natively in every web browser?', 'JavaScript', 'Python', 'Java', 'Objective-C'],
      es: [
        '¿Qué lenguaje corre de forma nativa en todos los navegadores?',
        'JavaScript',
        'Python',
        'Java',
        'Objective-C',
      ],
    },
    {
      en: [
        'What does CSS stand for?',
        'Cascading Style Sheets',
        'Computer Style System',
        'Creative Sheet Syntax',
        'Colorful Style Scripts',
      ],
      es: [
        '¿Qué significa CSS?',
        'Cascading Style Sheets',
        'Computer Style System',
        'Creative Sheet Syntax',
        'Colorful Style Scripts',
      ],
    },
    {
      en: [
        'What does API stand for?',
        'Application Programming Interface',
        'Automated Program Installer',
        'Advanced Protocol Integration',
        'Applied Programming Infrastructure',
      ],
      es: [
        '¿Qué significa API?',
        'Application Programming Interface',
        'Automated Program Installer',
        'Advanced Protocol Integration',
        'Applied Programming Infrastructure',
      ],
    },
    {
      en: ['In semantic versioning, which number changes for a breaking change?', 'Major', 'Minor', 'Patch', 'Build'],
      es: [
        'En el versionado semántico, ¿qué número cambia con un cambio incompatible?',
        'Mayor',
        'Menor',
        'Parche',
        'Build',
      ],
    },
    {
      en: [
        'What is a race condition?',
        'A bug caused by the timing of concurrent work',
        'A sorting algorithm',
        'A network protocol',
        'A CSS animation',
      ],
      es: [
        '¿Qué es una condición de carrera?',
        'Un error por el orden de tareas concurrentes',
        'Un algoritmo de ordenamiento',
        'Un protocolo de red',
        'Una animación de CSS',
      ],
    },
    {
      en: [
        'In SOLID, what does the “S” stand for?',
        'Single responsibility',
        'Simple design',
        'Separation of data and logic',
        'Secure by default',
      ],
      es: [
        'En SOLID, ¿qué significa la “S”?',
        'Responsabilidad única',
        'Diseño simple',
        'Separación de datos y lógica',
        'Seguro por defecto',
      ],
    },
    {
      en: [
        'What does the DRY principle say?',
        'Don’t repeat yourself',
        'Deploy on Fridays',
        'Document every line',
        'Debug right in production',
      ],
      es: [
        '¿Qué dice el principio DRY?',
        'No te repitas',
        'Despliega los viernes',
        'Documenta cada línea',
        'Depura directo en producción',
      ],
    },
    {
      en: [
        'What does a Dockerfile describe?',
        'The steps to build a container image',
        'DNS records',
        'Git hooks',
        'A database schema',
      ],
      es: [
        '¿Qué describe un Dockerfile?',
        'Pasos para construir una imagen de contenedor',
        'Registros DNS',
        'Hooks de Git',
        'Un esquema de base de datos',
      ],
    },
    {
      en: ['What is 5 in binary?', '101', '110', '111', '100'],
      es: ['¿Cuánto es 5 en binario?', '101', '110', '111', '100'],
    },
    {
      en: ['Who created the Linux kernel?', 'Linus Torvalds', 'Bill Gates', 'Steve Jobs', 'Dennis Ritchie'],
      es: ['¿Quién creó el kernel de Linux?', 'Linus Torvalds', 'Bill Gates', 'Steve Jobs', 'Dennis Ritchie'],
    },
    {
      en: [
        'Which algorithm finds shortest paths in a graph with non-negative weights?',
        'Dijkstra',
        'Kruskal',
        'Quicksort',
        'Binary search',
      ],
      es: [
        '¿Qué algoritmo encuentra caminos más cortos en un grafo con pesos no negativos?',
        'Dijkstra',
        'Kruskal',
        'Quicksort',
        'Búsqueda binaria',
      ],
    },
    {
      en: [
        'What does a unit test check?',
        'One small piece of code in isolation',
        'The whole system in production',
        'Only the user interface',
        'The server’s hardware',
      ],
      es: [
        '¿Qué revisa una prueba unitaria?',
        'Una pieza pequeña de código, aislada',
        'Todo el sistema en producción',
        'Solo la interfaz de usuario',
        'El hardware del servidor',
      ],
    },
    {
      en: [
        'What does “merge conflict” mean in Git?',
        'Two changes touch the same lines',
        'The remote is offline',
        'A commit has no message',
        'The branch name is taken',
      ],
      es: [
        '¿Qué es un “conflicto de merge” en Git?',
        'Dos cambios tocan las mismas líneas',
        'El remoto está caído',
        'Un commit no tiene mensaje',
        'El nombre de la rama ya existe',
      ],
    },
    {
      en: ['Which HTTP header carries a bearer token?', 'Authorization', 'Content-Type', 'Accept', 'Cache-Control'],
      es: ['¿Qué encabezado HTTP lleva un token bearer?', 'Authorization', 'Content-Type', 'Accept', 'Cache-Control'],
    },
  ],

  // Science and math
  memoryLeak: [
    {
      en: ['What is the chemical symbol for gold?', 'Au', 'Ag', 'Go', 'Gd'],
      es: ['¿Cuál es el símbolo químico del oro?', 'Au', 'Ag', 'Go', 'Gd'],
    },
    {
      en: ['What is 2 to the power of 10?', '1024', '1000', '512', '2048'],
      es: ['¿Cuánto es 2 elevado a la 10?', '1024', '1000', '512', '2048'],
    },
    {
      en: [
        'Roughly how fast does light travel in a vacuum?',
        '300,000 km/s',
        '30,000 km/s',
        '3,000 km/s',
        '3,000,000 km/s',
      ],
      es: [
        '¿A qué velocidad viaja la luz en el vacío, más o menos?',
        '300.000 km/s',
        '30.000 km/s',
        '3.000 km/s',
        '3.000.000 km/s',
      ],
    },
    {
      en: ['What is the largest planet in the Solar System?', 'Jupiter', 'Saturn', 'Neptune', 'Earth'],
      es: ['¿Cuál es el planeta más grande del sistema solar?', 'Júpiter', 'Saturno', 'Neptuno', 'La Tierra'],
    },
    {
      en: ['How many bits are in a byte?', '8', '4', '16', '10'],
      es: ['¿Cuántos bits tiene un byte?', '8', '4', '16', '10'],
    },
    {
      en: ['Which part of the cell produces most of its energy?', 'Mitochondria', 'Nucleus', 'Ribosome', 'Cell wall'],
      es: [
        '¿Qué parte de la célula produce la mayor parte de su energía?',
        'Mitocondria',
        'Núcleo',
        'Ribosoma',
        'Pared celular',
      ],
    },
    {
      en: ['Which of these numbers is prime?', '29', '21', '27', '33'],
      es: ['¿Cuál de estos números es primo?', '29', '21', '27', '33'],
    },
    {
      en: ['At sea level, at what temperature does water boil?', '100 °C', '90 °C', '120 °C', '80 °C'],
      es: ['A nivel del mar, ¿a qué temperatura hierve el agua?', '100 °C', '90 °C', '120 °C', '80 °C'],
    },
    {
      en: ['What is the chemical symbol for sodium?', 'Na', 'So', 'Sd', 'S'],
      es: ['¿Cuál es el símbolo químico del sodio?', 'Na', 'So', 'Sd', 'S'],
    },
    {
      en: ['What is the chemical symbol for iron?', 'Fe', 'Ir', 'In', 'I'],
      es: ['¿Cuál es el símbolo químico del hierro?', 'Fe', 'Ir', 'In', 'I'],
    },
    {
      en: ['Which element has atomic number 1?', 'Hydrogen', 'Helium', 'Oxygen', 'Carbon'],
      es: ['¿Qué elemento tiene número atómico 1?', 'Hidrógeno', 'Helio', 'Oxígeno', 'Carbono'],
    },
    {
      en: ['Which gas do plants take in for photosynthesis?', 'Carbon dioxide', 'Oxygen', 'Nitrogen', 'Helium'],
      es: ['¿Qué gas toman las plantas para la fotosíntesis?', 'Dióxido de carbono', 'Oxígeno', 'Nitrógeno', 'Helio'],
    },
    {
      en: ['What is the most abundant gas in Earth’s atmosphere?', 'Nitrogen', 'Oxygen', 'Carbon dioxide', 'Argon'],
      es: [
        '¿Cuál es el gas más abundante de la atmósfera terrestre?',
        'Nitrógeno',
        'Oxígeno',
        'Dióxido de carbono',
        'Argón',
      ],
    },
    {
      en: ['How many chromosomes does a typical human cell have?', '46', '23', '44', '48'],
      es: ['¿Cuántos cromosomas tiene una célula humana típica?', '46', '23', '44', '48'],
    },
    {
      en: ['Which planet is closest to the Sun?', 'Mercury', 'Venus', 'Mars', 'Earth'],
      es: ['¿Qué planeta está más cerca del Sol?', 'Mercurio', 'Venus', 'Marte', 'La Tierra'],
    },
    {
      en: ['Which planet is known as the Red Planet?', 'Mars', 'Venus', 'Jupiter', 'Mercury'],
      es: ['¿Qué planeta es conocido como el planeta rojo?', 'Marte', 'Venus', 'Júpiter', 'Mercurio'],
    },
    {
      en: ['What is π rounded to two decimals?', '3.14', '3.41', '3.16', '3.12'],
      es: ['¿Cuánto es π redondeado a dos decimales?', '3,14', '3,41', '3,16', '3,12'],
    },
    {
      en: ['What is the square root of 144?', '12', '14', '11', '16'],
      es: ['¿Cuál es la raíz cuadrada de 144?', '12', '14', '11', '16'],
    },
    {
      en: ['What do the interior angles of a triangle add up to?', '180°', '360°', '90°', '270°'],
      es: ['¿Cuánto suman los ángulos internos de un triángulo?', '180°', '360°', '90°', '270°'],
    },
    {
      en: ['What is 15% of 200?', '30', '15', '20', '35'],
      es: ['¿Cuánto es el 15 % de 200?', '30', '15', '20', '35'],
    },
    {
      en: ['What is 7 × 8?', '56', '54', '48', '64'],
      es: ['¿Cuánto es 7 × 8?', '56', '54', '48', '64'],
    },
    {
      en: ['What is the derivative of x²?', '2x', 'x', 'x³/3', '2'],
      es: ['¿Cuál es la derivada de x²?', '2x', 'x', 'x³/3', '2'],
    },
    {
      en: ['What is log₁₀(1000)?', '3', '10', '100', '30'],
      es: ['¿Cuánto es log₁₀(1000)?', '3', '10', '100', '30'],
    },
    {
      en: ['What is hexadecimal FF in decimal?', '255', '256', '15', '512'],
      es: ['¿Cuánto es FF hexadecimal en decimal?', '255', '256', '15', '512'],
    },
    {
      en: ['What comes next: 1, 1, 2, 3, 5, 8, …?', '13', '11', '12', '16'],
      es: ['¿Qué sigue: 1, 1, 2, 3, 5, 8, …?', '13', '11', '12', '16'],
    },
    {
      en: ['How many sides does a hexagon have?', '6', '5', '7', '8'],
      es: ['¿Cuántos lados tiene un hexágono?', '6', '5', '7', '8'],
    },
    {
      en: ['What is the area of a circle with radius r?', 'πr²', '2πr', 'πd', 'r²/2'],
      es: ['¿Cuál es el área de un círculo de radio r?', 'πr²', '2πr', 'πd', 'r²/2'],
    },
    {
      en: ['What is the chance of two heads in a row with a fair coin?', '1/4', '1/2', '1/3', '1/8'],
      es: ['¿Qué probabilidad hay de sacar dos caras seguidas con una moneda justa?', '1/4', '1/2', '1/3', '1/8'],
    },
    {
      en: ['Which particle has a negative charge?', 'Electron', 'Proton', 'Neutron', 'Photon'],
      es: ['¿Qué partícula tiene carga negativa?', 'Electrón', 'Protón', 'Neutrón', 'Fotón'],
    },
    {
      en: ['Which formula is Newton’s second law?', 'F = m·a', 'E = mc²', 'V = I·R', 'PV = nRT'],
      es: ['¿Qué fórmula es la segunda ley de Newton?', 'F = m·a', 'E = mc²', 'V = I·R', 'PV = nRT'],
    },
    {
      en: ['What is the SI unit of force?', 'Newton', 'Joule', 'Watt', 'Pascal'],
      es: ['¿Cuál es la unidad de fuerza del SI?', 'Newton', 'Julio', 'Vatio', 'Pascal'],
    },
    {
      en: ['What is the SI unit of energy?', 'Joule', 'Newton', 'Watt', 'Volt'],
      es: ['¿Cuál es la unidad de energía del SI?', 'Julio', 'Newton', 'Vatio', 'Voltio'],
    },
    {
      en: ['What is absolute zero in degrees Celsius?', '−273.15 °C', '−100 °C', '0 °C', '−459.67 °C'],
      es: ['¿Cuánto es el cero absoluto en grados Celsius?', '−273,15 °C', '−100 °C', '0 °C', '−459,67 °C'],
    },
    {
      en: ['What is the pH of pure water at 25 °C?', '7', '0', '14', '5'],
      es: ['¿Cuál es el pH del agua pura a 25 °C?', '7', '0', '14', '5'],
    },
    {
      en: ['What is the hardest natural mineral?', 'Diamond', 'Quartz', 'Topaz', 'Graphite'],
      es: ['¿Cuál es el mineral natural más duro?', 'Diamante', 'Cuarzo', 'Topacio', 'Grafito'],
    },
    {
      en: ['Which blood type can donate red cells to anyone?', 'O negative', 'AB positive', 'A positive', 'B negative'],
      es: [
        '¿Qué tipo de sangre puede donar glóbulos rojos a cualquiera?',
        'O negativo',
        'AB positivo',
        'A positivo',
        'B negativo',
      ],
    },
    {
      en: ['What is the largest organ of the human body?', 'Skin', 'Liver', 'Brain', 'Lungs'],
      es: ['¿Cuál es el órgano más grande del cuerpo humano?', 'La piel', 'El hígado', 'El cerebro', 'Los pulmones'],
    },
    {
      en: ['Where is most of a cell’s DNA kept?', 'Nucleus', 'Mitochondria', 'Golgi apparatus', 'Ribosome'],
      es: [
        '¿Dónde está la mayor parte del ADN de una célula?',
        'Núcleo',
        'Mitocondria',
        'Aparato de Golgi',
        'Ribosoma',
      ],
    },
    {
      en: [
        'What does DNA stand for?',
        'Deoxyribonucleic acid',
        'Dinitrogen acid',
        'Double nucleic acid',
        'Deoxyribose nitrate',
      ],
      es: [
        '¿Qué significa ADN?',
        'Ácido desoxirribonucleico',
        'Ácido dinitrogenado',
        'Ácido nucleico doble',
        'Nitrato de desoxirribosa',
      ],
    },
    {
      en: [
        'Who proposed evolution by natural selection in “On the Origin of Species”?',
        'Charles Darwin',
        'Gregor Mendel',
        'Louis Pasteur',
        'Isaac Newton',
      ],
      es: [
        '¿Quién propuso la evolución por selección natural en “El origen de las especies”?',
        'Charles Darwin',
        'Gregor Mendel',
        'Louis Pasteur',
        'Isaac Newton',
      ],
    },
    {
      en: [
        'Who formulated the theory of general relativity?',
        'Albert Einstein',
        'Isaac Newton',
        'Niels Bohr',
        'Max Planck',
      ],
      es: [
        '¿Quién formuló la teoría de la relatividad general?',
        'Albert Einstein',
        'Isaac Newton',
        'Niels Bohr',
        'Max Planck',
      ],
    },
    {
      en: [
        'About how long does sunlight take to reach Earth?',
        'About 8 minutes',
        'About 8 seconds',
        'About 1 hour',
        'About 1 day',
      ],
      es: [
        '¿Cuánto tarda la luz del Sol en llegar a la Tierra, más o menos?',
        'Unos 8 minutos',
        'Unos 8 segundos',
        'Más o menos una hora',
        'Más o menos un día',
      ],
    },
    {
      en: ['What is 3! (3 factorial)?', '6', '3', '9', '27'],
      es: ['¿Cuánto es 3! (3 factorial)?', '6', '3', '9', '27'],
    },
    {
      en: ['What is the next prime number after 13?', '17', '15', '19', '14'],
      es: ['¿Cuál es el siguiente número primo después de 13?', '17', '15', '19', '14'],
    },
    {
      en: [
        'Which scientist discovered penicillin?',
        'Alexander Fleming',
        'Marie Curie',
        'Robert Koch',
        'Edward Jenner',
      ],
      es: [
        '¿Qué científico descubrió la penicilina?',
        'Alexander Fleming',
        'Marie Curie',
        'Robert Koch',
        'Edward Jenner',
      ],
    },
  ],

  // Philosophy, history and culture
  fridayDeploy: [
    {
      en: ['Who wrote “I think, therefore I am”?', 'René Descartes', 'Immanuel Kant', 'Plato', 'David Hume'],
      es: ['¿Quién escribió “Pienso, luego existo”?', 'René Descartes', 'Immanuel Kant', 'Platón', 'David Hume'],
    },
    {
      en: ['Who wrote “The Republic”?', 'Plato', 'Aristotle', 'Socrates', 'Cicero'],
      es: ['¿Quién escribió “La República”?', 'Platón', 'Aristóteles', 'Sócrates', 'Cicerón'],
    },
    {
      en: [
        'Who wrote “One Hundred Years of Solitude”?',
        'Gabriel García Márquez',
        'Mario Vargas Llosa',
        'Jorge Luis Borges',
        'Julio Cortázar',
      ],
      es: [
        '¿Quién escribió “Cien años de soledad”?',
        'Gabriel García Márquez',
        'Mario Vargas Llosa',
        'Jorge Luis Borges',
        'Julio Cortázar',
      ],
    },
    {
      en: ['What is the capital of Colombia?', 'Bogotá', 'Medellín', 'Cali', 'Cartagena'],
      es: ['¿Cuál es la capital de Colombia?', 'Bogotá', 'Medellín', 'Cali', 'Cartagena'],
    },
    {
      en: [
        'Who wrote “Thus Spoke Zarathustra”?',
        'Friedrich Nietzsche',
        'Søren Kierkegaard',
        'Arthur Schopenhauer',
        'Karl Marx',
      ],
      es: [
        '¿Quién escribió “Así habló Zaratustra”?',
        'Friedrich Nietzsche',
        'Søren Kierkegaard',
        'Arthur Schopenhauer',
        'Karl Marx',
      ],
    },
    {
      en: ['In which year did humans first land on the Moon?', '1969', '1959', '1972', '1965'],
      es: ['¿En qué año llegó el ser humano a la Luna por primera vez?', '1969', '1959', '1972', '1965'],
    },
    {
      en: [
        'Which philosopher proposed the categorical imperative?',
        'Immanuel Kant',
        'John Stuart Mill',
        'Thomas Hobbes',
        'Baruch Spinoza',
      ],
      es: [
        '¿Qué filósofo propuso el imperativo categórico?',
        'Immanuel Kant',
        'John Stuart Mill',
        'Thomas Hobbes',
        'Baruch Spinoza',
      ],
    },
    {
      en: [
        'Which of the Seven Wonders of the Ancient World still stands?',
        'The Great Pyramid of Giza',
        'The Colossus of Rhodes',
        'The Lighthouse of Alexandria',
        'The Hanging Gardens of Babylon',
      ],
      es: [
        '¿Cuál de las siete maravillas del mundo antiguo sigue en pie?',
        'La Gran Pirámide de Guiza',
        'El Coloso de Rodas',
        'El Faro de Alejandría',
        'Los Jardines Colgantes de Babilonia',
      ],
    },
    {
      en: [
        'Who wrote “Don Quixote”?',
        'Miguel de Cervantes',
        'Lope de Vega',
        'Federico García Lorca',
        'Francisco de Quevedo',
      ],
      es: [
        '¿Quién escribió “Don Quijote de la Mancha”?',
        'Miguel de Cervantes',
        'Lope de Vega',
        'Federico García Lorca',
        'Francisco de Quevedo',
      ],
    },
    {
      en: ['Who painted the Mona Lisa?', 'Leonardo da Vinci', 'Michelangelo', 'Raphael', 'Caravaggio'],
      es: ['¿Quién pintó la Mona Lisa?', 'Leonardo da Vinci', 'Miguel Ángel', 'Rafael', 'Caravaggio'],
    },
    {
      en: ['Who painted “Guernica”?', 'Pablo Picasso', 'Salvador Dalí', 'Joan Miró', 'Diego Velázquez'],
      es: ['¿Quién pintó el “Guernica”?', 'Pablo Picasso', 'Salvador Dalí', 'Joan Miró', 'Diego Velázquez'],
    },
    {
      en: [
        'Which Colombian artist is famous for his voluminous figures?',
        'Fernando Botero',
        'Alejandro Obregón',
        'Omar Rayo',
        'Débora Arango',
      ],
      es: [
        '¿Qué artista colombiano es famoso por sus figuras voluminosas?',
        'Fernando Botero',
        'Alejandro Obregón',
        'Omar Rayo',
        'Débora Arango',
      ],
    },
    {
      en: ['In which year did Columbus first reach the Americas?', '1492', '1500', '1453', '1519'],
      es: ['¿En qué año llegó Colón por primera vez a América?', '1492', '1500', '1453', '1519'],
    },
    {
      en: ['In which year did the Berlin Wall fall?', '1989', '1991', '1985', '1961'],
      es: ['¿En qué año cayó el Muro de Berlín?', '1989', '1991', '1985', '1961'],
    },
    {
      en: ['In which year did World War II end?', '1945', '1939', '1944', '1918'],
      es: ['¿En qué año terminó la Segunda Guerra Mundial?', '1945', '1939', '1944', '1918'],
    },
    {
      en: ['In which year did the French Revolution begin?', '1789', '1776', '1815', '1848'],
      es: ['¿En qué año empezó la Revolución francesa?', '1789', '1776', '1815', '1848'],
    },
    {
      en: [
        'On which date does Colombia celebrate its independence?',
        'July 20',
        'September 15',
        'July 4',
        'September 16',
      ],
      es: [
        '¿En qué fecha celebra Colombia su independencia?',
        '20 de julio',
        '15 de septiembre',
        '4 de julio',
        '16 de septiembre',
      ],
    },
    {
      en: [
        'Who was the first president of Gran Colombia?',
        'Simón Bolívar',
        'Francisco de Paula Santander',
        'José de San Martín',
        'Antonio Nariño',
      ],
      es: [
        '¿Quién fue el primer presidente de la Gran Colombia?',
        'Simón Bolívar',
        'Francisco de Paula Santander',
        'José de San Martín',
        'Antonio Nariño',
      ],
    },
    {
      en: ['Which civilization built Machu Picchu?', 'The Inca', 'The Maya', 'The Aztecs', 'The Muisca'],
      es: ['¿Qué civilización construyó Machu Picchu?', 'Los incas', 'Los mayas', 'Los aztecas', 'Los muiscas'],
    },
    {
      en: ['Which city was buried by Vesuvius in 79 AD?', 'Pompeii', 'Athens', 'Carthage', 'Troy'],
      es: ['¿Qué ciudad quedó sepultada por el Vesubio en el año 79?', 'Pompeya', 'Atenas', 'Cartago', 'Troya'],
    },
    {
      en: ['Who was the first Roman emperor?', 'Augustus', 'Julius Caesar', 'Nero', 'Constantine'],
      es: ['¿Quién fue el primer emperador romano?', 'Augusto', 'Julio César', 'Nerón', 'Constantino'],
    },
    {
      en: ['In which country did the Renaissance begin?', 'Italy', 'France', 'England', 'Spain'],
      es: ['¿En qué país empezó el Renacimiento?', 'Italia', 'Francia', 'Inglaterra', 'España'],
    },
    {
      en: ['Who was Plato’s teacher?', 'Socrates', 'Aristotle', 'Pythagoras', 'Heraclitus'],
      es: ['¿Quién fue el maestro de Platón?', 'Sócrates', 'Aristóteles', 'Pitágoras', 'Heráclito'],
    },
    {
      en: ['Which philosopher tutored Alexander the Great?', 'Aristotle', 'Plato', 'Socrates', 'Diogenes'],
      es: ['¿Qué filósofo fue tutor de Alejandro Magno?', 'Aristóteles', 'Platón', 'Sócrates', 'Diógenes'],
    },
    {
      en: ['Which philosopher wrote the allegory of the cave?', 'Plato', 'Aristotle', 'Kant', 'Hegel'],
      es: ['¿Qué filósofo escribió la alegoría de la caverna?', 'Platón', 'Aristóteles', 'Kant', 'Hegel'],
    },
    {
      en: ['“I know that I know nothing” is attributed to…', 'Socrates', 'Plato', 'Aristotle', 'Epicurus'],
      es: ['“Solo sé que no sé nada” se atribuye a…', 'Sócrates', 'Platón', 'Aristóteles', 'Epicuro'],
    },
    {
      en: [
        'Who wrote the “Critique of Pure Reason”?',
        'Immanuel Kant',
        'G. W. F. Hegel',
        'René Descartes',
        'John Locke',
      ],
      es: [
        '¿Quién escribió la “Crítica de la razón pura”?',
        'Immanuel Kant',
        'G. W. F. Hegel',
        'René Descartes',
        'John Locke',
      ],
    },
    {
      en: ['Who wrote “Leviathan”?', 'Thomas Hobbes', 'John Locke', 'Jean-Jacques Rousseau', 'Niccolò Machiavelli'],
      es: ['¿Quién escribió “Leviatán”?', 'Thomas Hobbes', 'John Locke', 'Jean-Jacques Rousseau', 'Nicolás Maquiavelo'],
    },
    {
      en: ['Who wrote “The Prince”?', 'Niccolò Machiavelli', 'Thomas More', 'Dante Alighieri', 'Erasmus'],
      es: ['¿Quién escribió “El príncipe”?', 'Nicolás Maquiavelo', 'Tomás Moro', 'Dante Alighieri', 'Erasmo'],
    },
    {
      en: [
        'Who wrote “The Social Contract” (1762)?',
        'Jean-Jacques Rousseau',
        'Thomas Hobbes',
        'John Locke',
        'Montesquieu',
      ],
      es: [
        '¿Quién escribió “El contrato social” (1762)?',
        'Jean-Jacques Rousseau',
        'Thomas Hobbes',
        'John Locke',
        'Montesquieu',
      ],
    },
    {
      en: ['Who wrote “Being and Time”?', 'Martin Heidegger', 'Jean-Paul Sartre', 'Edmund Husserl', 'Hannah Arendt'],
      es: [
        '¿Quién escribió “Ser y tiempo”?',
        'Martin Heidegger',
        'Jean-Paul Sartre',
        'Edmund Husserl',
        'Hannah Arendt',
      ],
    },
    {
      en: [
        '“Existence precedes essence” is a key idea of…',
        'Jean-Paul Sartre',
        'Plato',
        'Thomas Aquinas',
        'Baruch Spinoza',
      ],
      es: [
        '“La existencia precede a la esencia” es una idea clave de…',
        'Jean-Paul Sartre',
        'Platón',
        'Tomás de Aquino',
        'Baruch Spinoza',
      ],
    },
    {
      en: ['Who wrote “The Second Sex”?', 'Simone de Beauvoir', 'Virginia Woolf', 'Hannah Arendt', 'Judith Butler'],
      es: [
        '¿Quién escribió “El segundo sexo”?',
        'Simone de Beauvoir',
        'Virginia Woolf',
        'Hannah Arendt',
        'Judith Butler',
      ],
    },
    {
      en: [
        'Who wrote “The Human Condition” (1958)?',
        'Hannah Arendt',
        'Simone Weil',
        'Simone de Beauvoir',
        'Iris Murdoch',
      ],
      es: [
        '¿Quién escribió “La condición humana” (1958)?',
        'Hannah Arendt',
        'Simone Weil',
        'Simone de Beauvoir',
        'Iris Murdoch',
      ],
    },
    {
      en: [
        'Who wrote the “Tractatus Logico-Philosophicus”?',
        'Ludwig Wittgenstein',
        'Bertrand Russell',
        'Rudolf Carnap',
        'Gottlob Frege',
      ],
      es: [
        '¿Quién escribió el “Tractatus Logico-Philosophicus”?',
        'Ludwig Wittgenstein',
        'Bertrand Russell',
        'Rudolf Carnap',
        'Gottlob Frege',
      ],
    },
    {
      en: [
        'Which philosopher wrote an “Ethics” in geometrical order?',
        'Baruch Spinoza',
        'Gottfried Leibniz',
        'René Descartes',
        'Blaise Pascal',
      ],
      es: [
        '¿Qué filósofo escribió una “Ética” demostrada según el orden geométrico?',
        'Baruch Spinoza',
        'Gottfried Leibniz',
        'René Descartes',
        'Blaise Pascal',
      ],
    },
    {
      en: ['Which branch of philosophy studies knowledge?', 'Epistemology', 'Ontology', 'Aesthetics', 'Logic'],
      es: ['¿Qué rama de la filosofía estudia el conocimiento?', 'Epistemología', 'Ontología', 'Estética', 'Lógica'],
    },
    {
      en: [
        '“The greatest happiness for the greatest number” is linked to…',
        'Jeremy Bentham',
        'Immanuel Kant',
        'Friedrich Nietzsche',
        'Søren Kierkegaard',
      ],
      es: [
        '“La mayor felicidad para el mayor número” se asocia con…',
        'Jeremy Bentham',
        'Immanuel Kant',
        'Friedrich Nietzsche',
        'Søren Kierkegaard',
      ],
    },
    {
      en: ['Who wrote “Capital” (Das Kapital)?', 'Karl Marx', 'Adam Smith', 'Max Weber', 'John Maynard Keynes'],
      es: ['¿Quién escribió “El capital”?', 'Karl Marx', 'Adam Smith', 'Max Weber', 'John Maynard Keynes'],
    },
    {
      en: ['Who wrote “The Wealth of Nations”?', 'Adam Smith', 'David Ricardo', 'Karl Marx', 'John Maynard Keynes'],
      es: [
        '¿Quién escribió “La riqueza de las naciones”?',
        'Adam Smith',
        'David Ricardo',
        'Karl Marx',
        'John Maynard Keynes',
      ],
    },
    {
      en: ['Who wrote “The Divine Comedy”?', 'Dante Alighieri', 'Petrarch', 'Giovanni Boccaccio', 'Virgil'],
      es: ['¿Quién escribió “La divina comedia”?', 'Dante Alighieri', 'Petrarca', 'Giovanni Boccaccio', 'Virgilio'],
    },
    {
      en: ['Who wrote “Hamlet”?', 'William Shakespeare', 'Christopher Marlowe', 'Charles Dickens', 'John Milton'],
      es: ['¿Quién escribió “Hamlet”?', 'William Shakespeare', 'Christopher Marlowe', 'Charles Dickens', 'John Milton'],
    },
    {
      en: ['Who wrote “Pedro Páramo”?', 'Juan Rulfo', 'Carlos Fuentes', 'Octavio Paz', 'Elena Garro'],
      es: ['¿Quién escribió “Pedro Páramo”?', 'Juan Rulfo', 'Carlos Fuentes', 'Octavio Paz', 'Elena Garro'],
    },
    {
      en: [
        'Which writer won the Nobel Prize in Literature in 1982?',
        'Gabriel García Márquez',
        'Pablo Neruda',
        'Octavio Paz',
        'Mario Vargas Llosa',
      ],
      es: [
        '¿Qué escritor ganó el Premio Nobel de Literatura en 1982?',
        'Gabriel García Márquez',
        'Pablo Neruda',
        'Octavio Paz',
        'Mario Vargas Llosa',
      ],
    },
    {
      en: [
        'Who composed the symphony that ends with the “Ode to Joy”?',
        'Ludwig van Beethoven',
        'Wolfgang Amadeus Mozart',
        'Johann Sebastian Bach',
        'Joseph Haydn',
      ],
      es: [
        '¿Quién compuso la sinfonía que termina con el “Himno a la alegría”?',
        'Ludwig van Beethoven',
        'Wolfgang Amadeus Mozart',
        'Johann Sebastian Bach',
        'Joseph Haydn',
      ],
    },
  ],
};

/** The quiz bank in one language, in the `{ q, a }` shape the game reads. */
export function quizQuestions(language: 'en' | 'es'): Record<BossKey, QuizQuestion[]> {
  const pick = (entries: readonly Bilingual[]) =>
    entries.map((entry) => {
      const [q, ...a] = entry[language];
      return { q, a };
    });
  return {
    mergeConflict: pick(BANK.mergeConflict),
    memoryLeak: pick(BANK.memoryLeak),
    fridayDeploy: pick(BANK.fridayDeploy),
    claudeCode: pick(SENIOR_BANK),
  };
}
