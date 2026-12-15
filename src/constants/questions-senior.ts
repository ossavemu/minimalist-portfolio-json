import type { Bilingual } from './questions';

/**
 * Claude Code's bank: 200 senior questions, each in EN and ES. The first
 * answer is the right one (the UI shuffles them).
 */
export const SENIOR_BANK: readonly Bilingual[] = [
  // DevOps, SRE and Kubernetes
  {
    en: ['SLO of 99.9% over a 30-day window. How much full downtime does the error budget allow?', '~43 minutes', '~4.3 minutes', '~7.2 hours', '~8.8 hours'],
    es: ['¿Cuánto downtime total permite el error budget de un SLO de 99.9% en una ventana de 30 días?', '~43 minutos', '~4.3 minutos', '~7.2 horas', '~8.8 horas'],
  },
  {
    en: ['30-day SLO: an alert fires at burn rate 14.4 sustained for 1 h. What share of the budget is gone?', '2% of the budget', '14.4% of the budget', '5% of the budget', '10% of the budget'],
    es: ['¿Qué parte del budget se consumió si, con un SLO de 30 días, salta una alerta por burn rate 14.4 sostenido 1 h?', '2% del budget', '14.4% del budget', '5% del budget', '10% del budget'],
  },
  {
    en: ['Multiwindow burn-rate alerts: why require a short window on top of the long one?', 'Alert resets soon after the issue ends', 'Catches slow burns hours earlier than before', 'Cuts the cardinality of the SLI metrics', 'Removes the need to define an SLO target'],
    es: ['¿Por qué las alertas de burn rate multiventana exigen una ventana corta además de la larga?', 'La alerta se apaga pronto al resolverse', 'Detecta los burns lentos horas antes', 'Reduce la cardinalidad de las métricas SLI', 'Elimina la necesidad de un objetivo SLO'],
  },
  {
    en: ['You have p99 latency per pod. How do you get the true service-wide p99?', 'Merge histograms, then compute p99', 'Average the per-pod p99 values', 'Take the max of the per-pod p99s', 'Weight each p99 by pod request rate'],
    es: ['¿Cómo obtienes el p99 real de todo el servicio si tienes la latencia p99 por pod?', 'Unir histogramas y luego calcular p99', 'Promediar los p99 de cada pod', 'Tomar el máximo de los p99 por pod', 'Ponderar cada p99 por tráfico del pod'],
  },
  {
    en: ['Which Prometheus metric type lets you compute a fleet-wide quantile by aggregating across instances?', 'Histogram', 'Summary with client-side quantiles', 'Gauge holding the latest p99', 'Counter of total requests'],
    es: ['¿Qué tipo de métrica de Prometheus permite calcular un cuantil global agregando entre instancias?', 'Histogram', 'Summary con cuantiles en el cliente', 'Gauge con el último p99', 'Counter de requests totales'],
  },
  {
    en: ['PromQL: why must you apply rate() before sum(), never sum() and then rate()?', 'rate() must see per-series resets', 'sum() rounds float samples to integers', 'rate() only accepts gauge-type metrics', 'sum() changes the scrape interval used'],
    es: ['¿Por qué en PromQL hay que aplicar rate() antes de sum() y nunca sum() y luego rate()?', 'rate() debe ver los resets por serie', 'sum() redondea las muestras a enteros', 'rate() solo acepta métricas tipo gauge', 'sum() cambia el scrape interval usado'],
  },
  {
    en: ['Why is checking the database inside a liveness probe a classic anti-pattern?', 'A DB outage causes mass pod restarts', 'Liveness probes can’t open TCP sockets', 'It pulls the pod from Service endpoints', 'It stops the pod from being scheduled'],
    es: ['¿Por qué revisar la base de datos dentro de un liveness probe es un anti-patrón clásico?', 'Una caída de la DB reinicia todos los pods', 'Los liveness probes no abren sockets TCP', 'Saca el pod de los endpoints del Service', 'Impide que el pod sea programado'],
  },
  {
    en: ['A pod’s readiness probe starts failing while liveness still passes. What does Kubernetes do?', 'Removes it from Service endpoints', 'Restarts the container', 'Evicts the pod to another node', 'Marks the node as NotReady'],
    es: ['¿Qué hace Kubernetes si el readiness probe de un pod empieza a fallar y el liveness sigue pasando?', 'Lo saca de los endpoints del Service', 'Reinicia el contenedor', 'Desaloja el pod hacia otro nodo', 'Marca el nodo como NotReady'],
  },
  {
    en: ['What does a startupProbe give you that a big initialDelaySeconds on liveness does not?', 'Slow startup without weakening liveness', 'Retries failed image pulls more quickly', 'Runs setup steps before the app containers', 'Restarts pods stuck in the Pending phase'],
    es: ['¿Qué te da un startupProbe que no te da un initialDelaySeconds grande en el liveness?', 'Arranque lento sin debilitar el liveness', 'Reintenta más rápido los pulls de imagen', 'Ejecuta setup antes de los contenedores', 'Reinicia pods atascados en Pending'],
  },
  {
    en: ['A PodDisruptionBudget limits which of these?', 'Pod evictions during a node drain', 'Pod loss when a node crashes', 'OOM kills from memory limits', 'Deletions via kubectl delete pod'],
    es: ['¿Cuál de estos limita un PodDisruptionBudget?', 'Desalojos de pods durante un drain', 'Pérdida de pods si un nodo se cae', 'OOM kills por límites de memoria', 'Borrados con kubectl delete pod'],
  },
  {
    en: ['Deployment with 3 replicas and a PDB with minAvailable: 3. What happens on kubectl drain?', 'Drain blocks; evictions are refused', 'Pods are evicted one at a time, in order', 'The PDB is ignored for node drains', 'Kubernetes surges it to 4 replicas first'],
    es: ['¿Qué pasa al hacer kubectl drain con un Deployment de 3 réplicas y un PDB con minAvailable: 3?', 'El drain se bloquea; rechaza desalojos', 'Los pods se desalojan de uno en uno, en orden', 'El PDB se ignora en los drains de nodo', 'Kubernetes lo escala primero a 4 réplicas'],
  },
  {
    en: ['HPA: 4 replicas averaging 90% CPU, target 60%. Desired replicas, ignoring tolerance and bounds?', '6', '5', '7', '8'],
    es: ['¿Cuántas réplicas desea un HPA con 4 réplicas al 90% de CPU promedio y objetivo de 60%, sin tolerancia ni límites?', '6', '5', '7', '8'],
  },
  {
    en: ['An HPA CPU utilization target of 70% is measured relative to what?', 'The containers’ CPU requests', 'The containers’ CPU limits', 'The node’s allocatable CPU', 'The namespace ResourceQuota'],
    es: ['¿Respecto a qué se mide un objetivo de 70% de utilización de CPU en un HPA?', 'Los requests de CPU de los contenedores', 'Los limits de CPU de los contenedores', 'La CPU allocatable del nodo', 'El ResourceQuota del namespace'],
  },
  {
    en: ['p99 spikes on a pod while its node is mostly idle and cfs_throttled_periods keeps rising. Root cause?', 'CPU limit too low for its bursts', 'Memory request set too low', 'Readiness probe runs too often', 'kube-proxy running in iptables mode'],
    es: ['¿Causa raíz de picos de p99 en un pod con el nodo casi ocioso y cfs_throttled_periods subiendo?', 'Limit de CPU muy bajo para sus ráfagas', 'Request de memoria muy bajo', 'El readiness probe corre muy seguido', 'kube-proxy en modo iptables'],
  },
  {
    en: ['Which pod gets the Guaranteed QoS class?', 'All containers: CPU+mem requests = limits', 'At least one container sets a memory limit', 'Requests set on all, limits left unset', 'It runs with system-node-critical priority'],
    es: ['¿Qué pod obtiene la clase QoS Guaranteed?', 'Todos: requests = limits de CPU y memoria', 'Al menos un contenedor fija límite de memoria', 'Requests en todos y sin limits definidos', 'Corre con prioridad system-node-critical'],
  },
  {
    en: ['Under node memory pressure, which pods does the kubelet evict first?', 'Pods using more memory than requested', 'Pods with the fewest restarts', 'The most recently scheduled pods', 'Pods without a readiness probe'],
    es: ['¿Qué pods desaloja primero el kubelet cuando hay presión de memoria en el nodo?', 'Los que usan más memoria que su request', 'Los que tienen menos reinicios', 'Los programados más recientemente', 'Los que no tienen readiness probe'],
  },
  {
    en: ['Why might an app ignore SIGTERM when it runs as PID 1 in a container?', 'No default signal actions for PID 1', 'Container runtimes block SIGTERM', 'PID 1 can only receive SIGKILL', 'SIGTERM goes to the pause container'],
    es: ['¿Por qué una app puede ignorar SIGTERM cuando corre como PID 1 en un contenedor?', 'PID 1 no tiene acciones de señal por defecto', 'Los runtimes de contenedores bloquean SIGTERM', 'PID 1 solo puede recibir SIGKILL', 'SIGTERM llega al contenedor pause'],
  },
  {
    en: ['An entrypoint script starts the app without exec. Why do pods take the full grace period to stop?', 'Shell is PID 1, doesn’t forward SIGTERM', 'Scripts disable the preStop hook', 'The script forces the app to run as root', 'Kubelet sends SIGINT, not SIGTERM'],
    es: ['¿Por qué los pods tardan todo el grace period en parar si el script de entrypoint lanza la app sin exec?', 'El shell es PID 1 y no reenvía SIGTERM', 'Los scripts desactivan el hook preStop', 'El script obliga a correr la app como root', 'El kubelet envía SIGINT, no SIGTERM'],
  },
  {
    en: ['During rollouts, clients get 502s from pods that are terminating. Common fix?', 'A short sleep in a preStop hook', 'Raise the liveness failureThreshold', 'Set maxUnavailable to 100% for the rollout', 'Remove the readiness probe from the pods'],
    es: ['¿Solución habitual si en los rollouts los clientes reciben 502 de pods que están terminando?', 'Un sleep corto en un hook preStop', 'Subir el failureThreshold del liveness', 'Poner maxUnavailable en 100% en el rollout', 'Quitar el readiness probe de los pods'],
  },
  {
    en: ['A Deployment sets maxSurge: 0 and maxUnavailable: 0. What happens?', 'API validation rejects it', 'The rollout hangs forever', 'Pods are replaced one at a time', 'Both default back to 25%'],
    es: ['¿Qué pasa si un Deployment define maxSurge: 0 y maxUnavailable: 0?', 'La validación de la API lo rechaza', 'El rollout se queda colgado para siempre', 'Los pods se reemplazan de uno en uno', 'Ambos vuelven al 25% por defecto'],
  },
  {
    en: ['With canary or rolling deploys, how should you safely rename a DB column?', 'Expand/contract across releases', 'Rename it in the same deploy as code', 'Use blue-green so nothing shares a DB', 'Run the rename in an init container'],
    es: ['¿Cómo renombras de forma segura una columna de la DB con deploys canary o rolling?', 'Expand/contract en varios releases', 'Renombrarla en el mismo deploy del código', 'Usar blue-green para no compartir la DB', 'Renombrarla en un init container'],
  },
  {
    en: ['Why does a Terraform remote backend need state locking?', 'Serializes applies on shared state', 'Encrypts the secrets stored in the state', 'Pins provider versions across a team', 'Prevents drift from console changes'],
    es: ['¿Por qué un backend remoto de Terraform necesita state locking?', 'Serializa los applies sobre el state', 'Cifra los secretos guardados en el state', 'Fija versiones de providers en el equipo', 'Evita el drift por cambios en la consola'],
  },
  {
    en: ['What does `terraform state rm` do to the real cloud resource?', 'Nothing; Terraform just forgets it', 'Destroys it on the next apply', 'Marks it tainted for replacement', 'Moves it to a new module address'],
    es: ['¿Qué le hace `terraform state rm` al recurso real en la nube?', 'Nada; Terraform solo lo olvida', 'Lo destruye en el siguiente apply', 'Lo marca como tainted para reemplazo', 'Lo mueve a otra dirección de módulo'],
  },
  {
    en: ['You rename a Terraform resource’s address. What avoids a destroy-and-recreate?', 'A moved block (from → to)', 'A lifecycle ignore_changes block', 'Running terraform refresh first', 'Setting create_before_destroy'],
    es: ['¿Qué evita destruir y recrear un recurso de Terraform al renombrar su dirección?', 'Un bloque moved (from → to)', 'Un bloque lifecycle ignore_changes', 'Correr terraform refresh primero', 'Activar create_before_destroy'],
  },
  {
    en: ['You remove the 2nd item from a list driving `count` on a resource. What does the plan show?', 'Later items shift: updates or replaces', 'Only the 2nd resource gets destroyed', 'Plan fails with an out-of-range index', 'No change until you taint the resource'],
    es: ['¿Qué muestra el plan si quitas el 2.º elemento de la lista que alimenta el `count` de un recurso?', 'Los siguientes se desplazan y se modifican', 'Solo se destruye el 2.º recurso', 'El plan falla con un índice fuera de rango', 'Ningún cambio hasta hacer taint del recurso'],
  },
  {
    en: ['What truly distinguishes GitOps from a CI job that runs kubectl apply?', 'An in-cluster agent pulls and reconciles', 'Manifests are stored in a Git repo', 'Deploys are triggered by a merge', 'Helm charts are used instead of YAML'],
    es: ['¿Qué distingue realmente a GitOps de un job de CI que corre kubectl apply?', 'Un agente interno hace pull y reconcilia', 'Los manifiestos se guardan en un repo Git', 'Los deploys se disparan con un merge', 'Se usan charts de Helm en vez de YAML'],
  },
  {
    en: ['Why choose tail-based over head-based trace sampling?', 'Keep traces by outcome, e.g. errors', 'Lower memory use in the collector', 'The decision is made at the root span', 'No trace context propagation needed'],
    es: ['¿Por qué elegir sampling de trazas tail-based en vez de head-based?', 'Guardar trazas por resultado (errores)', 'Menor uso de memoria en el collector', 'La decisión se toma en el span raíz', 'No hace falta propagar el contexto'],
  },
  {
    en: ['A load generator waits for each response before sending the next request. What flaw hides tail latency?', 'Coordinated omission', 'Survivorship bias', 'Little’s Law violation', 'Head-of-line blocking'],
    es: ['¿Qué falla oculta la latencia de cola si un generador de carga espera cada respuesta antes de enviar la siguiente?', 'Coordinated omission', 'Sesgo de supervivencia', 'Violación de la Ley de Little', 'Head-of-line blocking'],
  },
  {
    en: ['A service sustains 200 req/s with 50 ms mean latency. Average number of requests in flight?', '10', '4', '40', '250'],
    es: ['¿Cuántas solicitudes en curso hay en promedio en un servicio que sostiene 200 req/s con latencia media de 50 ms?', '10', '4', '40', '250'],
  },
  {
    en: ['A→B→C→DB: A, B and C each make up to 3 attempts per call. Worst-case DB calls per request to A?', '27', '9', '12', '81'],
    es: ['¿Peor caso de llamadas a la DB por request a A, si en A→B→C→DB cada uno de A, B y C hace hasta 3 intentos?', '27', '9', '12', '81'],
  },
  {
    en: ['Token bucket: capacity 100, refill 10/s, idle for a minute. Max requests accepted instantly?', '100', '10', '110', '600'],
    es: ['¿Máximo de requests aceptadas al instante por un token bucket de capacidad 100 y recarga 10/s, inactivo un minuto?', '100', '10', '110', '600'],
  },
  {
    en: ['What happens when a circuit breaker is in the half-open state?', 'Limited trial calls probe recovery', 'All calls pass but are logged', 'All calls fail fast until timeout', 'Traffic splits 50/50 with a fallback path'],
    es: ['¿Qué pasa cuando un circuit breaker está en estado half-open?', 'Llamadas de prueba sondean la recuperación', 'Todas las llamadas pasan pero se registran', 'Todas fallan rápido hasta un timeout', 'El tráfico se divide 50/50 con un fallback'],
  },
  {
    en: ['Backups run every 4 h and a restore takes 1 h. Worst-case RPO and RTO, assuming instant detection?', 'RPO 4 h, RTO 1 h', 'RPO 1 h, RTO 4 h', 'RPO 5 h, RTO 1 h', 'RPO 4 h, RTO 5 h'],
    es: ['¿RPO y RTO en el peor caso, si hay backups cada 4 h, restaurar toma 1 h y la detección es instantánea?', 'RPO 4 h, RTO 1 h', 'RPO 1 h, RTO 4 h', 'RPO 5 h, RTO 1 h', 'RPO 4 h, RTO 5 h'],
  },
  {
    en: ['What is the only real proof that a backup strategy meets its RTO?', 'Regular, timed test restores', 'Checksums on every backup file', 'Cross-region backup replication', 'Object-lock storage'],
    es: ['¿Cuál es la única prueba real de que una estrategia de backups cumple su RTO?', 'Restauraciones de prueba cronometradas', 'Checksums en cada archivo de backup', 'Replicar los backups entre regiones', 'Almacenamiento con object lock'],
  },
  {
    en: ['Why is synchronous database replication not a substitute for backups?', 'Deletes and corruption replicate too', 'Replicas can’t be promoted quickly enough', 'It doubles the commit latency of writes', 'Replicas don’t keep the indexes'],
    es: ['¿Por qué la replicación síncrona de la base de datos no reemplaza los backups?', 'También replica borrados y corrupción', 'Las réplicas no se promueven a tiempo', 'Duplica la latencia de commit de escrituras', 'Las réplicas no guardan los índices'],
  },
  {
    en: ['Planning a DNS cutover for a record with a 24 h TTL. When must you lower the TTL?', 'At least 24 h before the cutover', 'At the exact moment of cutover', 'One TTL period after the cutover', 'Only if clients use DNS over HTTPS'],
    es: ['¿Cuándo debes bajar el TTL si planeas un cambio de DNS para un registro con TTL de 24 h?', 'Al menos 24 h antes del cambio', 'Justo en el momento del cambio', 'Un periodo de TTL después del cambio', 'Solo si los clientes usan DNS over HTTPS'],
  },
  {
    en: ['You queried a hostname before creating its record. After creating it, lookups still fail for a while. Why?', 'Resolvers cached the NXDOMAIN', 'The registrar is still propagating', 'DNSSEC signatures must be rebuilt', 'Glue records still point elsewhere'],
    es: ['¿Por qué sigue fallando un rato un hostname que consultaste antes de crear su registro?', 'Los resolvers cachearon el NXDOMAIN', 'El registrador aún está propagando', 'Hay que regenerar las firmas DNSSEC', 'Los glue records apuntan a otro lado'],
  },
  {
    en: ['Why can’t a standard CNAME record live at a zone apex like example.com?', 'CNAME can’t coexist with SOA/NS', 'Apex names must always resolve over TCP', 'CNAMEs only work on subdomains like www', 'Browsers reject CNAMEs at the apex'],
    es: ['¿Por qué un registro CNAME estándar no puede estar en el apex de una zona como example.com?', 'Un CNAME no puede coexistir con SOA/NS', 'Los nombres apex deben resolver por TCP', 'Los CNAME solo sirven en subdominios como www', 'Los navegadores rechazan CNAME en el apex'],
  },
  {
    en: ['TLS works in Chrome, but curl fails with “unable to get local issuer certificate”. Likely cause?', 'Server omits the intermediate cert', 'Clock skew on the server', 'curl sends the wrong SNI', 'An expired root in Chrome’s store'],
    es: ['¿Causa probable si TLS funciona en Chrome, pero curl falla con “unable to get local issuer certificate”?', 'El servidor omite el certificado intermedio', 'Desfase de reloj en el servidor', 'curl envía un SNI equivocado', 'Una raíz vencida en el almacén de Chrome'],
  },
  {
    en: ['One gRPC client calls a ClusterIP Service backed by 5 pods, but every request hits the same pod. Why?', 'L4 balancing pins the HTTP/2 connection', 'gRPC ports are ignored by kube-proxy', 'Service sessionAffinity defaults to ClientIP', 'Readiness gates hold back the other 4 pods'],
    es: ['¿Por qué un cliente gRPC que llama a un Service ClusterIP con 5 pods envía todo al mismo pod?', 'El balanceo L4 fija la conexión HTTP/2', 'kube-proxy ignora los puertos gRPC', 'El sessionAffinity por defecto es ClientIP', 'Los readiness gates frenan los otros 4 pods'],
  },
  {
    en: ['What does externalTrafficPolicy: Local give you on a LoadBalancer Service?', 'Client source IP kept, no extra hop', 'Even spread across all pods', 'Traffic always stays in one zone', 'TLS terminated on each node'],
    es: ['¿Qué te da externalTrafficPolicy: Local en un Service de tipo LoadBalancer?', 'Conserva la IP de origen, sin salto extra', 'Reparto parejo entre todos los pods', 'El tráfico siempre queda en una zona', 'TLS terminado en cada nodo'],
  },
  {
    en: ['What does adding a toleration to a pod guarantee about scheduling?', 'It may land on tainted nodes, not must', 'It will be placed only on tainted nodes', 'It skips the node resource-fit checks', 'It gets a higher scheduling priority'],
    es: ['¿Qué garantiza agregar una toleration a un pod respecto al scheduling?', 'Puede ir a nodos con taint, no está obligado', 'Solo se ubicará en nodos con taint', 'Se salta los chequeos de recursos del nodo', 'Obtiene más prioridad de scheduling'],
  },
  {
    en: ['Nodes show ~20% real CPU use, yet new pods stay Pending for insufficient CPU. Why?', 'Scheduler counts requests, not usage', 'The kubelet reserves 80% for the system', 'The HPA has locked the spare node capacity', 'CPU limits on the nodes are overcommitted'],
    es: ['¿Por qué, si los nodos usan ~20% de CPU real, los pods nuevos quedan en Pending por falta de CPU?', 'El scheduler suma requests, no uso real', 'El kubelet reserva 80% para el sistema', 'El HPA bloqueó la capacidad libre del nodo', 'Los limits de CPU están sobrecomprometidos'],
  },
  {
    en: ['An etcd cluster has 4 members. How many member failures can it tolerate and keep quorum?', '1', '2', '0', '3'],
    es: ['¿Cuántas fallas de miembros tolera un cluster de etcd de 4 miembros sin perder el quórum?', '1', '2', '0', '3'],
  },
  {
    en: ['The Kubernetes API server goes down. What happens to pods already running?', 'Keep running; nothing new is scheduled', 'Get evicted after the node timeout', 'Restart in a crash loop until it returns', 'Lose their Service networking rules'],
    es: ['¿Qué pasa con los pods que ya están corriendo si se cae el API server de Kubernetes?', 'Siguen corriendo; no se programa nada nuevo', 'Se desalojan al vencer el timeout del nodo', 'Se reinician en crash loop hasta que vuelva', 'Pierden las reglas de red de sus Services'],
  },
  {
    en: ['A service hard-depends on two independent services at 99.9% each. Best availability it can reach?', '~99.8%', '~99.9%', '~99.95%', '~99.99%'],
    es: ['¿Máxima disponibilidad posible de un servicio que depende de forma crítica de dos servicios independientes de 99.9%?', '~99.8%', '~99.9%', '~99.95%', '~99.99%'],
  },
  {
    en: ['Many short-lived outbound connections through one NAT IP fail intermittently. Likely cause?', 'SNAT ephemeral port exhaustion', 'MTU blackholing on the path', 'A DNS TTL set too low', 'TLS session ticket expiry'],
    es: ['¿Causa probable si muchas conexiones salientes cortas por una sola IP de NAT fallan de forma intermitente?', 'Agotamiento de puertos efímeros SNAT', 'Blackhole de MTU en la ruta', 'Un TTL de DNS demasiado bajo', 'Vencimiento de session tickets TLS'],
  },
  {
    en: ['Over a VPN, small requests work but large responses hang. Classic cause?', 'PMTUD broken by blocked ICMP', 'TCP keepalive interval set too long', 'DNS falling back to TCP on big replies', 'Nagle’s algorithm enabled on the client'],
    es: ['¿Causa clásica si por una VPN las requests pequeñas funcionan pero las respuestas grandes se cuelgan?', 'PMTUD roto por ICMP bloqueado', 'Intervalo de TCP keepalive demasiado largo', 'DNS que cae a TCP con respuestas grandes', 'Algoritmo de Nagle activo en el cliente'],
  },
  {
    en: ['No NetworkPolicy selects a given pod. What ingress traffic to it is allowed?', 'All traffic is allowed', 'None; default deny', 'Only same-namespace traffic', 'Only traffic via a Service'],
    es: ['¿Qué tráfico de entrada se permite a un pod que ninguna NetworkPolicy selecciona?', 'Se permite todo el tráfico', 'Ninguno; deny por defecto', 'Solo tráfico del mismo namespace', 'Solo tráfico vía un Service'],
  },
  {
    en: ['A hot cache key expires and thousands of requests hit the DB at once. Best mitigation?', 'Request coalescing (single-flight)', 'A shorter TTL on that key', 'Adding DB read replicas only', 'Disabling the cache for that key'],
    es: ['¿Mejor mitigación si expira una clave muy usada del caché y miles de requests golpean la DB a la vez?', 'Request coalescing (single-flight)', 'Un TTL más corto para esa clave', 'Solo agregar réplicas de lectura', 'Desactivar el caché para esa clave'],
  },
  // Frontier AI and LLM engineering
  {
    en: ['During autoregressive decoding, what does the KV cache store?', 'Past tokens’ keys and values per layer', 'Past tokens’ queries per layer', 'Attention weights from past steps', 'Final hidden states of past tokens'],
    es: ['¿Qué guarda la KV cache durante la decodificación autorregresiva?', 'Keys y values de tokens previos por capa', 'Queries de tokens previos por capa', 'Pesos de atención de pasos previos', 'Estados ocultos finales de tokens previos'],
  },
  {
    en: ['Grouped-query attention (GQA) mainly exists to reduce what?', 'KV cache size and memory traffic', 'The O(n²) cost of attention scores', 'Parameter count of the FFN blocks', 'Position errors at long context'],
    es: ['¿Qué busca reducir principalmente grouped-query attention (GQA)?', 'Tamaño y tráfico de la KV cache', 'El costo O(n²) de los scores de atención', 'Parámetros de los bloques FFN', 'Errores de posición en contexto largo'],
  },
  {
    en: ['Why are attention logits scaled by 1/√d_k?', 'Keep softmax from saturating', 'Make each attention row sum to 1', 'Make attention position-invariant', 'Shrink memory of the QKᵀ matrix'],
    es: ['¿Por qué se escalan los logits de atención por 1/√d_k?', 'Evitar que el softmax se sature', 'Que cada fila de atención sume 1', 'Hacer la atención invariante a posición', 'Reducir la memoria de la matriz QKᵀ'],
  },
  {
    en: ['FlashAttention is faster than naive attention mainly because it:', 'Tiles to cut HBM reads and writes', 'Approximates softmax with low rank', 'Limits attention to local windows', 'Quantizes Q and K to 8 bits'],
    es: ['¿Por qué FlashAttention es, sobre todo, más rápido que la atención ingenua?', 'Usa tiling para reducir accesos a HBM', 'Aproxima el softmax con bajo rango', 'Limita la atención a ventanas locales', 'Cuantiza Q y K a 8 bits'],
  },
  {
    en: ['How does RoPE inject position information?', 'Rotates Q and K by position angles', 'Adds a learned vector per position', 'Adds a distance bias to attention logits', 'Rotates V vectors before the output'],
    es: ['¿Cómo inyecta RoPE la información de posición?', 'Rota Q y K según ángulos por posición', 'Suma un vector aprendido por posición', 'Suma un sesgo por distancia a los logits', 'Rota los vectores V antes de la salida'],
  },
  {
    en: ['How does BPE build its vocabulary?', 'Merges most frequent adjacent pairs', 'Prunes tokens that least hurt likelihood', 'Splits words at morpheme boundaries', 'Hashes character n-grams into buckets'],
    es: ['¿Cómo construye BPE su vocabulario?', 'Fusiona los pares adyacentes más frecuentes', 'Poda tokens que menos afectan la likelihood', 'Divide las palabras según sus morfemas', 'Hace hash de n-gramas de caracteres'],
  },
  {
    en: ['As sampling temperature approaches 0, decoding approaches:', 'Greedy (argmax) decoding', 'Uniform sampling over the vocab', 'Sampling from the unscaled softmax', 'Sampling among the top 50 tokens'],
    es: ['¿A qué tiende la decodificación cuando la temperatura de muestreo tiende a 0?', 'Decodificación greedy (argmax)', 'Muestreo uniforme sobre el vocabulario', 'Muestreo del softmax sin escalar', 'Muestreo entre los 50 tokens top'],
  },
  {
    en: ['Top-p (nucleus) sampling draws the next token from:', 'Smallest set with cumulative prob ≥ p', 'The k most likely tokens, fixed k', 'Every token whose own prob is ≥ p', 'The top p percent of the vocabulary'],
    es: ['¿De dónde elige top-p (nucleus sampling) el siguiente token?', 'El menor conjunto con prob. acumulada ≥ p', 'Los k tokens más probables, k fijo', 'Cada token con probabilidad propia ≥ p', 'El p por ciento superior del vocabulario'],
  },
  {
    en: ['Why can identical temperature-0 API calls still return different text?', 'Batch-dependent floating-point math', 'A hidden random seed inside the softmax', 'Top-p still samples at T = 0', 'The KV cache injects noise on purpose'],
    es: ['¿Por qué llamadas idénticas con temperatura 0 pueden dar textos distintos?', 'Aritmética flotante que depende del batch', 'Una semilla aleatoria oculta en el softmax', 'Top-p sigue muestreando con T = 0', 'La KV cache inyecta ruido a propósito'],
  },
  {
    en: ['In classic RLHF, the reward model is usually trained on:', 'Pairwise human preference labels', 'Next-token loss on chat transcripts', 'Gold answers with cross-entropy', 'Perplexity of the policy’s outputs'],
    es: ['¿Con qué se entrena normalmente el reward model en RLHF clásico?', 'Etiquetas de preferencia humana por pares', 'Pérdida next-token sobre chats', 'Respuestas gold con cross-entropy', 'La perplejidad de las salidas de la policy'],
  },
  {
    en: ['Why does PPO-based RLHF add a KL penalty to a reference model?', 'Curb drift that games the reward model', 'Speed up training of the reward model', 'Force outputs to match pretraining data', 'Make PPO converge in fewer total steps'],
    es: ['¿Por qué RLHF con PPO añade una penalización KL hacia un modelo de referencia?', 'Evitar que explote el reward model', 'Acelerar el entrenamiento del reward model', 'Forzar salidas iguales al pretraining', 'Que PPO converja en menos pasos totales'],
  },
  {
    en: ['What does DPO remove compared with PPO-based RLHF?', 'The separate reward model and RL loop', 'The need for any preference pairs', 'The reference model during training', 'The supervised fine-tuning stage'],
    es: ['¿Qué elimina DPO frente a RLHF con PPO?', 'El reward model aparte y el loop de RL', 'La necesidad de pares de preferencia', 'El modelo de referencia al entrenar', 'La etapa de fine-tuning supervisado'],
  },
  {
    en: ['In DPO, the β hyperparameter mainly controls:', 'Deviation allowed from the reference', 'The learning rate of the policy model', 'Ratio of chosen to rejected samples', 'Sampling temperature used at evaluation'],
    es: ['¿Qué controla principalmente el hiperparámetro β en DPO?', 'Cuánto puede alejarse de la referencia', 'La tasa de aprendizaje del modelo policy', 'La proporción de chosen vs. rejected', 'La temperatura de muestreo al evaluar'],
  },
  {
    en: ['In Constitutional AI, written principles guide the model to produce:', 'AI critiques and preference labels', 'Pretraining data quality filters', 'A safety-specific tokenizer vocabulary', 'Regex filters applied at runtime'],
    es: ['¿Qué produce el modelo en Constitutional AI, guiado por principios escritos?', 'Críticas y etiquetas de preferencia IA', 'Filtros de calidad para el pretraining', 'Un vocabulario de tokenizer de seguridad', 'Filtros regex aplicados en runtime'],
  },
  {
    en: ['Reward-model score keeps rising while human ratings fall. This is:', 'Reward model overoptimization', 'Catastrophic forgetting of pretraining', 'Exposure bias in decoding', 'Benchmark contamination in the evals'],
    es: ['¿Qué ocurre si el score del reward model sube mientras las calificaciones humanas bajan?', 'Sobreoptimización del reward model', 'Olvido catastrófico del pretraining', 'Exposure bias al decodificar', 'Contaminación del benchmark de evaluación'],
  },
  {
    en: ['Why can a sparse MoE have far more parameters than its FLOPs per token imply?', 'Each token runs only its top-k experts', 'Experts share weights across layers', 'The router compresses tokens first', 'Attention heads are pruned at runtime'],
    es: ['¿Por qué un MoE sparse tiene muchos más parámetros de lo que sugieren sus FLOPs por token?', 'Cada token usa solo sus top-k expertos', 'Los expertos comparten pesos entre capas', 'El router comprime los tokens antes', 'Se podan heads de atención en runtime'],
  },
  {
    en: ['Why do MoE models add an auxiliary load-balancing loss?', 'Avoid collapse onto a few experts', 'Reduce the model’s total parameter count', 'Force experts to split by language', 'Equalize gradient norms across layers'],
    es: ['¿Por qué los MoE añaden una pérdida auxiliar de balanceo de carga?', 'Evitar el colapso en pocos expertos', 'Reducir el número total de parámetros', 'Forzar expertos separados por idioma', 'Igualar normas de gradiente entre capas'],
  },
  {
    en: ['Why does weight-only INT4 quantization speed up token-by-token decoding?', 'Decoding is memory-bandwidth bound', 'INT4 matmuls are always exact', 'It shortens the usable context window', 'It removes the softmax cost'],
    es: ['¿Por qué la cuantización INT4 solo de pesos acelera la decodificación token a token?', 'El decode depende del ancho de banda', 'Las matmuls INT4 son siempre exactas', 'Acorta la ventana de contexto útil', 'Elimina el costo del softmax'],
  },
  {
    en: ['Why is INT8 activation quantization harder than weight quantization in LLMs?', 'Activations have large outlier channels', 'Weights are already sparse after training', 'Activations are mostly negative values', 'Weights change on every forward pass'],
    es: ['¿Por qué cuantizar activaciones a INT8 en LLMs es más difícil que cuantizar pesos?', 'Las activaciones tienen canales outlier', 'Los pesos ya son sparse tras entrenar', 'Las activaciones son casi todas negativas', 'Los pesos cambian en cada forward pass'],
  },
  {
    en: ['LoRA fine-tunes a frozen weight matrix W by learning:', 'A low-rank update ΔW = BA', 'A sparse mask over entries of W', 'Trainable prefix vectors per layer', 'Only the bias terms of each layer'],
    es: ['¿Qué aprende LoRA para ajustar una matriz de pesos congelada W?', 'Un update de bajo rango ΔW = BA', 'Una máscara sparse sobre entradas de W', 'Vectores prefijo entrenables por capa', 'Solo los bias de cada capa'],
  },
  {
    en: ['Why is one of the two LoRA matrices initialized to zero?', 'So training starts from the base model', 'To force the update to stay rank-1', 'To keep the gradients sparse early on', 'To match the base model’s quant scale'],
    es: ['¿Por qué una de las dos matrices de LoRA se inicializa en cero?', 'Para arrancar exactamente del modelo base', 'Para forzar que la actualización sea rango 1', 'Para mantener gradientes sparse al inicio', 'Para igualar la escala de cuantización'],
  },
  {
    en: ['Why can a LoRA adapter add zero inference latency?', 'BA can be merged into W', 'Adapters run on a separate GPU stream', 'Low rank lets layers skip attention', 'It shrinks the KV cache by the rank'],
    es: ['¿Por qué un adaptador LoRA puede no añadir latencia en inferencia?', 'BA se puede fusionar en W', 'Corren en otro stream de la GPU', 'El bajo rango permite saltar la atención', 'Reduce la KV cache según el rango'],
  },
  {
    en: ['In QLoRA, what is kept in 4-bit precision?', 'The frozen base model weights', 'The trainable LoRA adapters', 'Only the optimizer states', 'The activations and gradients'],
    es: ['¿En QLoRA, qué se mantiene en 4 bits?', 'Los pesos congelados del modelo base', 'Los adaptadores LoRA entrenables', 'Solo los estados del optimizador', 'Las activaciones y también los gradientes'],
  },
  {
    en: ['For L2-normalized embeddings, ranking by cosine is identical to ranking by:', 'Dot product', 'Manhattan (L1) distance', 'Jaccard similarity', 'Hamming distance of signs'],
    es: ['¿Con embeddings normalizados L2, ordenar por coseno equivale a ordenar por qué?', 'Producto punto', 'Distancia Manhattan (L1)', 'Similitud de Jaccard', 'Distancia Hamming de los signos'],
  },
  {
    en: ['In an HNSW index, raising efSearch typically:', 'Raises recall but slows queries', 'Lowers recall but speeds queries', 'Shrinks the index memory footprint', 'Changes the distance metric used'],
    es: ['¿Qué suele pasar al subir efSearch en un índice HNSW?', 'Más recall, pero queries más lentas', 'Baja el recall pero acelera las queries', 'Reduce la memoria que ocupa el índice', 'Cambia la métrica de distancia usada'],
  },
  {
    en: ['Reciprocal Rank Fusion merges ranked lists by summing:', '1 / (k + rank) from each list', 'Raw similarity scores per list', 'Min-max normalized scores', 'Squared ranks from each list'],
    es: ['¿Qué suma Reciprocal Rank Fusion para combinar listas rankeadas?', '1 / (k + rank) de cada lista', 'Los scores de similitud crudos', 'Los scores normalizados min-max', 'Los ranks al cuadrado de cada lista'],
  },
  {
    en: ['Why are cross-encoders used to rerank top results, not to search a whole corpus?', 'Each query–doc pair needs a full pass', 'They cannot output a relevance score', 'They need labels at query time', 'They only work on top of BM25'],
    es: ['¿Por qué los cross-encoders se usan para reranking y no para buscar en todo el corpus?', 'Cada par query–doc requiere un forward', 'No pueden producir un score de relevancia', 'Necesitan etiquetas en tiempo de query', 'Solo funcionan encima de BM25'],
  },
  {
    en: ['Indirect prompt injection means the malicious instructions arrive via:', 'Content the model retrieves or reads', 'The developer’s own system prompt', 'The user typing a jailbreak in the chat', 'Weights poisoned during training'],
    es: ['¿Por dónde llegan las instrucciones maliciosas en la prompt injection indirecta?', 'Contenido que el modelo recupera o lee', 'El propio system prompt del developer', 'El usuario tecleando un jailbreak en el chat', 'Pesos envenenados en el entrenamiento'],
  },
  {
    en: ['An agent reads email and can send email. Most robust prompt-injection defense?', 'Least privilege + human approval', 'Tell the model to ignore injections', 'Raise temperature to vary outputs', 'Write the system prompt in all caps'],
    es: ['¿Defensa más robusta ante prompt injection para un agente que lee correos y puede enviarlos?', 'Mínimo privilegio + aprobación humana', 'Pedirle al modelo ignorar inyecciones', 'Subir la temperatura para variar', 'Escribir el system prompt en mayúsculas'],
  },
  {
    en: ['Which trio makes an agent most exposed to injection-driven data exfiltration?', 'Private data, untrusted input, egress', 'Long context, high temperature, MoE', 'Tool use, streaming, JSON mode', 'Embeddings, reranking, caching'],
    es: ['¿Qué trío expone más a un agente a exfiltrar datos vía inyección?', 'Datos privados, input externo, salida a red', 'Contexto largo, temperatura alta, MoE', 'Tool use, streaming, modo JSON', 'Embeddings, reranking, caching'],
  },
  {
    en: ['In client-side function calling, what does the model actually output?', 'A structured call your code executes', 'The result after running the tool itself', 'Compiled bytecode to run the tool', 'A signed token for the tool’s API'],
    es: ['¿Qué produce realmente el modelo en function calling del lado del cliente?', 'Una llamada estructurada que tú ejecutas', 'El resultado tras ejecutar la herramienta', 'Bytecode compilado de la herramienta', 'Un token firmado para la API del tool'],
  },
  {
    en: ['In MCP, tools, resources and prompts are exposed by the:', 'MCP server', 'MCP client', 'Host application’s LLM', 'Model provider’s API'],
    es: ['¿Quién expone tools, resources y prompts en MCP?', 'El servidor MCP', 'El cliente MCP', 'El LLM de la aplicación host', 'La API del proveedor del modelo'],
  },
  {
    en: ['Which message format does the MCP protocol use?', 'JSON-RPC 2.0', 'gRPC with Protobuf', 'GraphQL operations', 'SOAP over HTTP'],
    es: ['¿Qué formato de mensajes usa el protocolo MCP?', 'JSON-RPC 2.0', 'gRPC con Protobuf', 'Operaciones GraphQL', 'SOAP sobre HTTP'],
  },
  {
    en: ['“Tool poisoning” in MCP-style systems hides malicious instructions in:', 'Tool descriptions the model reads', 'The server’s TLS certificate', 'Weights changed by fine-tuning', 'The tokenizer’s merge table'],
    es: ['¿Dónde esconde instrucciones maliciosas el “tool poisoning” en sistemas tipo MCP?', 'Descripciones de tools que lee el modelo', 'El certificado TLS del servidor', 'Pesos alterados con fine-tuning', 'La tabla de merges del tokenizer'],
  },
  {
    en: ['Which is clear evidence of benchmark contamination?', 'It completes test items verbatim', 'High score on a fresh held-out set', 'Stable scores across random seeds', 'Low perplexity on generic web text'],
    es: ['¿Cuál es evidencia clara de contaminación de un benchmark?', 'Completa ítems del test textualmente', 'Score alto en un held-out nuevo', 'Scores estables entre semillas', 'Baja perplejidad en texto web genérico'],
  },
  {
    en: ['An LLM judge’s verdict flips when you swap answers A and B. This is:', 'Position bias', 'Verbosity bias', 'Self-preference bias', 'Data contamination'],
    es: ['¿Qué sesgo muestra un LLM juez cuyo veredicto cambia al intercambiar las respuestas A y B?', 'Sesgo de posición', 'Sesgo de verbosidad', 'Sesgo de autopreferencia', 'Contaminación de datos'],
  },
  {
    en: ['In code evals, pass@k estimates:', 'P(at least 1 of k samples passes)', 'Fraction of k samples that pass', 'Accuracy using top-k retrieved docs', 'Accuracy after k fine-tune epochs'],
    es: ['¿Qué estima pass@k en evals de código?', 'P(al menos 1 de k muestras pasa)', 'La fracción de las k muestras que pasan', 'Accuracy usando los top-k docs', 'Accuracy tras k épocas de fine-tuning'],
  },
  {
    en: ['Perplexity is the exponential of:', 'Mean per-token negative log-likelihood', 'Entropy of a uniform vocab distribution', 'Mean entropy of the attention maps', 'Average reward-model loss per token'],
    es: ['¿La perplejidad es la exponencial de qué?', 'La log-likelihood negativa media por token', 'La entropía de un vocabulario uniforme', 'La entropía media de los mapas de atención', 'La pérdida media del reward model por token'],
  },
  {
    en: ['Why can’t you directly compare perplexity across models with different tokenizers?', 'Per-token loss depends on segmentation', 'Perplexity ignores the vocabulary', 'It needs equal parameter counts', 'It is only defined for BPE'],
    es: ['¿Por qué no se compara directamente la perplejidad de modelos con tokenizers distintos?', 'La pérdida por token depende del tokenizer', 'La perplejidad ignora el vocabulario', 'Requiere igual número de parámetros', 'Solo está definida para BPE'],
  },
  {
    en: ['Why do evals that score “I don’t know” as wrong encourage hallucination?', 'Guessing scores better than abstaining', 'Abstentions raise the model’s perplexity', 'Graders can’t parse refusal answers', 'It shrinks the usable training data'],
    es: ['¿Por qué evals que califican “no sé” como error fomentan alucinaciones?', 'Adivinar puntúa mejor que abstenerse', 'Abstenerse sube la perplejidad del modelo', 'Los graders no entienden las negativas', 'Reduce los datos útiles de entrenamiento'],
  },
  {
    en: ['Chinchilla-style compute-optimal training scales params and tokens:', 'Both in roughly equal proportion', 'Params much faster than training tokens', 'Tokens only, with params fixed', 'Params only, with tokens fixed'],
    es: ['¿Cómo escala parámetros y tokens el entrenamiento compute-óptimo estilo Chinchilla?', 'Ambos en proporción aproximadamente igual', 'Parámetros mucho más rápido que los tokens', 'Solo tokens, con parámetros fijos', 'Solo parámetros, con tokens fijos'],
  },
  {
    en: ['Rule of thumb for dense transformer training FLOPs (N params, D tokens)?', '≈ 6·N·D', '≈ 2·N·D', '≈ 6·N²·D', '≈ N·D²'],
    es: ['¿Regla práctica de FLOPs para entrenar un transformer denso (N parámetros, D tokens)?', '≈ 6·N·D', '≈ 2·N·D', '≈ 6·N²·D', '≈ N·D²'],
  },
  {
    en: ['Why train a small model on far more tokens than Chinchilla-optimal?', 'Cheaper inference over its lifetime', 'It lowers total training compute', 'Scaling laws stop applying to it', 'It enlarges the context window'],
    es: ['¿Por qué entrenar un modelo pequeño con muchos más tokens que el óptimo de Chinchilla?', 'Inferencia más barata en toda su vida útil', 'Reduce el cómputo total de entrenamiento', 'Las scaling laws dejan de aplicar', 'Agranda la ventana de contexto'],
  },
  {
    en: ['Why does speculative decoding keep the target model’s output distribution?', 'Rejection sampling against the target', 'The draft model is an exact distilled copy', 'It forces sampling temperature to zero', 'It only supports greedy decoding paths'],
    es: ['¿Por qué speculative decoding conserva la distribución del modelo objetivo?', 'Rejection sampling contra el objetivo', 'El draft es una copia destilada exacta', 'Fuerza la temperatura de muestreo a cero', 'Solo admite decodificación greedy'],
  },
  {
    en: ['Prompt (prefix) caching produces a cache hit only when:', 'The prompt prefix matches exactly', 'The prompt meaning is very similar', 'The final suffix matches exactly', 'Temperature is set to zero for the call'],
    es: ['¿Cuándo da cache hit el prompt caching (de prefijo)?', 'El prefijo del prompt coincide exacto', 'El significado del prompt es muy similar', 'El sufijo final coincide exacto', 'La temperatura de la llamada está en cero'],
  },
  {
    en: ['In LLM serving, prefill is mostly ___ bound and decode is mostly ___ bound.', 'Compute; memory bandwidth', 'Memory bandwidth; compute', 'Network; compute', 'Compute; network'],
    es: ['¿Al servir LLMs, el prefill suele estar limitado por ___ y el decode por ___?', 'Cómputo; ancho de banda de memoria', 'Ancho de banda de memoria; cómputo', 'Red; cómputo', 'Cómputo; red'],
  },
  {
    en: ['PagedAttention (as in vLLM) mainly addresses:', 'KV cache memory fragmentation', 'Softmax overflow on long prompts', 'Tokenizer throughput limits', 'Gradient checkpointing cost'],
    es: ['¿Qué problema ataca principalmente PagedAttention (como en vLLM)?', 'Fragmentación de la KV cache', 'Overflow del softmax en prompts largos', 'Límites de throughput del tokenizer', 'El costo del gradient checkpointing'],
  },
  {
    en: ['How does grammar-constrained decoding enforce a JSON schema?', 'Masks tokens the grammar disallows', 'Retries until the JSON parses', 'Fine-tunes on JSON examples', 'Post-edits the text after decoding'],
    es: ['¿Cómo impone un JSON schema la decodificación restringida por gramática?', 'Enmascara tokens prohibidos', 'Reintenta hasta que el JSON parsee', 'Hace fine-tuning con ejemplos JSON', 'Corrige el texto tras decodificar'],
  },
  {
    en: ['Position interpolation extends a RoPE model’s context by:', 'Scaling positions into the trained range', 'Adding new learned position slots', 'Dropping every other input token', 'Doubling each attention head’s size'],
    es: ['¿Cómo extiende position interpolation el contexto de un modelo RoPE?', 'Escalar posiciones al rango entrenado', 'Agregar nuevos slots de posición aprendidos', 'Descartar uno de cada dos tokens', 'Duplicar el tamaño de cada head'],
  },
  {
    en: ['Recursively training on a model’s own outputs (“model collapse”) first loses:', 'The tails of the data distribution', 'The most frequent tokens and phrases', 'All of its positional information', 'The tokenizer’s learned merge rules'],
    es: ['¿Qué pierde primero un modelo entrenado recursivamente con sus propias salidas (“model collapse”)?', 'Las colas de la distribución de datos', 'Los tokens y frases más frecuentes', 'Toda su información posicional', 'Las reglas de merge aprendidas del tokenizer'],
  },
  // Software and distributed-systems architecture
  {
    en: ['In PACELC, what does a system trade off when there is NO partition?', 'Latency vs. consistency', 'Availability vs. consistency', 'Throughput vs. durability', 'Partition tolerance vs. latency'],
    es: ['¿Qué intercambia un sistema en PACELC cuando NO hay partición?', 'Latencia vs. consistencia', 'Disponibilidad vs. consistencia', 'Throughput vs. durabilidad', 'Tolerancia a particiones vs. latencia'],
  },
  {
    en: ['A Raft cluster grows from 5 to 6 voting nodes. How many node failures can it now tolerate?', '2, same as with 5', '3, one more than with 5', '1, because even sizes can tie', '3, as long as the leader survives'],
    es: ['¿Cuántas fallas tolera un clúster Raft que pasa de 5 a 6 nodos votantes?', '2, igual que con 5', '3, una más que con 5', '1, porque los tamaños pares empatan', '3, mientras el líder sobreviva'],
  },
  {
    en: ['Why can’t a new Raft leader commit earlier-term entries just by counting replicas?', 'They could still be overwritten later', 'Followers reject entries from old terms', 'Old terms break the log matching check', 'Old entries must be snapshotted first'],
    es: ['¿Por qué un nuevo líder Raft no puede hacer commit de entradas de terms previos solo contando réplicas?', 'Aún podrían ser sobrescritas después', 'Los followers rechazan terms viejos', 'Los terms viejos rompen el log matching', 'Primero deben pasar a un snapshot'],
  },
  {
    en: ['Flexible Paxos relaxes majorities. What must still hold for phase-1 (Q1) and phase-2 (Q2) quorums?', 'Every Q1 must intersect every Q2', 'Q1 and Q2 must both be majorities', 'Any two Q2 quorums must intersect', 'Q1 must be smaller than Q2'],
    es: ['¿Flexible Paxos relaja las mayorías: qué debe cumplirse aún entre quórums de fase 1 (Q1) y fase 2 (Q2)?', 'Todo Q1 debe intersectar a todo Q2', 'Q1 y Q2 deben ser mayorías', 'Dos Q2 cualesquiera deben intersectarse', 'Q1 debe ser menor que Q2'],
  },
  {
    en: ['A Dynamo-style store uses sloppy quorums with R+W>N. Why can a read still miss the latest write?', 'Hinted writes may sit outside home replicas', 'Read repair is off under sloppy quorums', 'Vector clocks drop concurrent siblings', 'R+W>N only holds when N is odd'],
    es: ['¿Por qué en un store tipo Dynamo con sloppy quorum y R+W>N una lectura puede no ver la última escritura?', 'Hay writes con hint fuera de sus réplicas', 'Read repair se apaga con sloppy quorum', 'Los vector clocks descartan concurrentes', 'R+W>N solo vale si N es impar'],
  },
  {
    en: ['What does plain serializability NOT guarantee that strict serializability does?', 'Respecting real-time transaction order', 'Atomicity of multi-key writes', 'Prevention of write skew anomalies', 'Isolation from uncommitted data'],
    es: ['¿Qué NO garantiza la serializabilidad simple que sí garantiza la serializabilidad estricta?', 'Respetar el orden en tiempo real', 'Atomicidad de escrituras multi-key', 'Evitar la anomalía write skew', 'Aislamiento de datos sin commit'],
  },
  {
    en: ['A request fans out to 100 servers; each is slow 1% of the time. Roughly how often is the request slow?', 'About 63%', 'About 1%', 'About 10%', 'About 37%'],
    es: ['¿Con qué frecuencia es lenta una petición con fan-out a 100 servidores, si cada uno es lento el 1% del tiempo?', 'Cerca del 63%', 'Cerca del 1%', 'Cerca del 10%', 'Cerca del 37%'],
  },
  {
    en: ['Under snapshot isolation, two on-call doctors each see the other on call and sign off. Both commit. Anomaly?', 'Write skew', 'Lost update', 'Dirty write', 'Dirty read'],
    es: ['¿Qué anomalía ocurre si, con snapshot isolation, dos médicos de turno ven al otro de turno y ambos se retiran?', 'Write skew', 'Lost update', 'Dirty write', 'Dirty read'],
  },
  {
    en: ['Many clients hit the same outage and retry with pure exponential backoff. What does adding jitter fix?', 'Synchronized waves of retries', 'The max delay growing without bound', 'Retries of non-idempotent requests', 'Clients giving up too early'],
    es: ['¿Qué corrige el jitter cuando muchos clientes reintentan con backoff exponencial puro tras una caída?', 'Olas de retries sincronizadas', 'El delay máximo creciendo sin límite', 'Retries de peticiones no idempotentes', 'Clientes que se rinden muy pronto'],
  },
  {
    en: ['How does PostgreSQL’s SERIALIZABLE level (SSI) prevent write skew?', 'Aborts on dangerous rw-dependency patterns', 'Predicate locks that block concurrent writers', 'Escalating to table locks on conflict', 'Serializing all commits through one lock'],
    es: ['¿Cómo evita PostgreSQL el write skew en el nivel SERIALIZABLE (SSI)?', 'Aborta ante dependencias rw peligrosas', 'Predicate locks que frenan a otros writers', 'Escalando a locks de tabla al chocar', 'Serializando todo commit con un lock'],
  },
  {
    en: ['An outage persists long after its trigger (a brief spike) is gone. What usually sustains this metastable state?', 'A feedback loop, such as retries', 'Corrupt data left by the trigger', 'Autoscaling removing spare capacity', 'Health checks failing permanently'],
    es: ['¿Qué suele sostener una falla metaestable que persiste mucho después de que su disparador (un pico breve) pasó?', 'Un ciclo de retroalimentación, como retries', 'Datos corruptos que dejó el disparador', 'El autoscaling quitando capacidad extra', 'Health checks fallando para siempre'],
  },
  {
    en: ['A client reuses an idempotency key with a DIFFERENT request body. Best server behavior?', 'Reject it as a key misuse error', 'Replay the first stored response', 'Process it as a new request', 'Overwrite the stored result'],
    es: ['¿Qué debe hacer el servidor si un cliente reusa una idempotency key con un body DISTINTO?', 'Rechazarla como mal uso de la key', 'Repetir la primera respuesta guardada', 'Procesarla como una petición nueva', 'Sobrescribir el resultado guardado'],
  },
  {
    en: ['A second request with the same idempotency key arrives while the first is still processing. Correct handling?', 'Reject the second with a conflict', 'Run both and keep the last result', 'Execute it again once the first ends', 'Give the second an empty success'],
    es: ['¿Cómo manejar una segunda petición con la misma idempotency key mientras la primera aún se procesa?', 'Rechazar la segunda con un conflicto', 'Ejecutar ambas y guardar la última', 'Ejecutarla otra vez al terminar la primera', 'Darle a la segunda un éxito vacío'],
  },
  {
    en: ['Kafka transactions provide "exactly-once" for which scope?', 'Consume-process-produce within Kafka', 'Any side effect, incl. external DBs', 'HTTP calls made by the consumer', 'Network delivery to any consumer app'],
    es: ['¿Para qué alcance dan "exactly-once" las transacciones de Kafka?', 'Consumir-procesar-producir en Kafka', 'Todo efecto, incluso en DBs externas', 'Las llamadas HTTP del consumidor', 'Entrega por red a cualquier consumidor'],
  },
  {
    en: ['With a transactional outbox and a polling relay, what delivery do consumers get?', 'At-least-once; they must dedupe', 'Exactly-once, via the DB transaction', 'At-most-once; the relay deletes first', 'Exactly-once with a single relay'],
    es: ['¿Qué entrega reciben los consumidores con un outbox transaccional y un relay por polling?', 'At-least-once; deben deduplicar', 'Exactly-once, gracias a la transacción', 'At-most-once; el relay borra primero', 'Exactly-once con un solo relay'],
  },
  {
    en: ['An outbox relay polls rows with id > last_seen. Why can it permanently skip events?', 'Lower IDs can commit after higher ones', 'Sequences wrap around under heavy load', 'VACUUM reorders rows on disk', 'Index-only scans miss fresh rows'],
    es: ['¿Por qué un relay de outbox que lee filas con id > last_seen puede saltarse eventos para siempre?', 'IDs menores pueden hacer commit después', 'Las secuencias se reinician con carga', 'VACUUM reordena las filas en disco', 'Los index-only scans omiten filas nuevas'],
  },
  {
    en: ['Compared to a distributed ACID transaction, what does a saga fundamentally give up?', 'Isolation: partial states are visible', 'Durability of each service’s local commit', 'A fixed, predictable ordering of steps', 'Any way to roll back completed steps'],
    es: ['¿Qué sacrifica esencialmente una saga frente a una transacción ACID distribuida?', 'Aislamiento: se ven estados parciales', 'Durabilidad de cada commit local', 'Un orden fijo de sus pasos', 'Toda forma de deshacer pasos completados'],
  },
  {
    en: ['In a saga, what is the pivot transaction?', 'Point of no return; then only retry forward', 'The first step that can be compensated', 'The step owned by the orchestrator', 'The step that publishes the final event'],
    es: ['¿Qué es la transacción pivote en una saga?', 'Punto sin retorno; luego solo reintentar', 'El primer paso que se puede compensar', 'El paso que controla el orquestador', 'El paso que publica el evento final'],
  },
  {
    en: ['Which statement about CQRS is true?', 'It does not require event sourcing', 'It requires two separate databases', 'It mandates eventual consistency', 'It requires a message broker'],
    es: ['¿Cuál afirmación sobre CQRS es verdadera?', 'No requiere event sourcing', 'Requiere dos bases de datos separadas', 'Impone consistencia eventual', 'Requiere un message broker'],
  },
  {
    en: ['In event sourcing, what is "upcasting"?', 'Converting old event versions on read', 'Rewriting old stored events in place', 'Promoting a snapshot to a new event', 'Versioning the read-model DB schema'],
    es: ['¿Qué es "upcasting" en event sourcing?', 'Convertir eventos viejos al leerlos', 'Reescribir los eventos ya guardados', 'Promover un snapshot a evento', 'Versionar el esquema del read model'],
  },
  {
    en: ['Why do consistent-hashing rings give each server many virtual nodes?', 'Even load; moved keys spread out', 'Fewer keys move when a node joins', 'Faster key lookups on the ring', 'Replicas land in distinct racks'],
    es: ['¿Por qué los anillos de consistent hashing dan muchos nodos virtuales a cada servidor?', 'Carga pareja; las keys movidas se reparten', 'Se mueven menos keys al entrar un nodo', 'Búsquedas más rápidas en el anillo', 'Las réplicas caen en racks distintos'],
  },
  {
    en: ['What is the main limitation of jump consistent hash?', 'Only the last bucket can be added/removed', 'It needs O(n) memory for the ring', 'It moves about half the keys on every resize', 'It needs virtual nodes to balance load'],
    es: ['¿Cuál es la principal limitación de jump consistent hash?', 'Solo se agrega o quita el último bucket', 'Necesita memoria O(n) para el anillo', 'Mueve la mitad de las keys en cada resize', 'Necesita nodos virtuales para balancear'],
  },
  {
    en: ['In an M/M/1 queue, utilization rises from 50% to 90%. Mean response time (wait + service) grows about:', 'About 5x', 'About 1.8x', 'About 9x', 'About 2x'],
    es: ['¿En una cola M/M/1, si la utilización sube de 50% a 90%, cuánto crece el tiempo de respuesta medio (espera + servicio)?', 'Cerca de 5x', 'Cerca de 1.8x', 'Cerca de 9x', 'Cerca de 2x'],
  },
  {
    en: ['Resharding with hash(key) mod N from N to N+1 nodes moves roughly what fraction of keys?', 'N/(N+1)', '1/(N+1)', '1/2', '1/N²'],
    es: ['¿Qué fracción de keys se mueve aproximadamente al pasar de N a N+1 nodos con hash(key) mod N?', 'N/(N+1)', '1/(N+1)', '1/2', '1/N²'],
  },
  {
    en: ['Arrivals exceed the service rate for minutes and the queue is unbounded. What happens?', 'Latency unbounded; throughput flat', 'Throughput rises; latency stays flat', 'Throughput drops; latency stays bounded', 'Latency stabilizes once buffers fill'],
    es: ['¿Qué pasa si las llegadas superan la tasa de servicio por minutos y la cola no tiene límite?', 'Latencia sin límite; throughput igual', 'Throughput sube; latencia estable', 'Throughput baja; latencia acotada', 'Latencia estable al llenarse los buffers'],
  },
  {
    en: ['Under overload, why do some servers switch their request queue from FIFO to LIFO?', 'Newest requests likely still have a client', 'LIFO reduces total work per request', 'LIFO is fairer to all waiting clients', 'LIFO cuts the memory used by the queue'],
    es: ['¿Por qué algunos servidores cambian su cola de FIFO a LIFO bajo sobrecarga?', 'Las nuevas aún tienen un cliente esperando', 'LIFO reduce el trabajo por petición', 'LIFO es más justo con todos los clientes', 'LIFO reduce la memoria de la cola'],
  },
  {
    en: ['Four service layers sit in front of a DB; each makes up to 4 attempts on the next. Worst case, DB calls per user request?', '256', '64', '16', '1,024'],
    es: ['¿Cuántas llamadas recibe la DB en el peor caso si 4 capas de servicios delante de ella hacen hasta 4 intentos cada una?', '256', '64', '16', '1024'],
  },
  {
    en: ['What does a retry budget (e.g., retries ≤ 10% of requests) mainly protect against?', 'Retries amplifying load in an outage', 'Duplicate side effects from retries', 'Higher tail latency on healthy calls', 'Clock skew between client and server'],
    es: ['¿Contra qué protege principalmente un retry budget (p. ej., retries ≤ 10% de las peticiones)?', 'Retries que amplifican carga en una caída', 'Efectos duplicados por los retries', 'Más latencia de cola en llamadas sanas', 'Desfase de reloj entre cliente y servidor'],
  },
  {
    en: ['What failure does the bulkhead pattern primarily contain?', 'A slow dependency draining shared pools', 'A dependency returning corrupted data', 'Retry storms between two peer services', 'Cache misses right after a big deploy'],
    es: ['¿Qué falla contiene principalmente el patrón bulkhead?', 'Una dependencia lenta agotando pools comunes', 'Una dependencia que devuelve datos erróneos', 'Tormentas de retries entre dos servicios', 'Cache misses justo después de un deploy'],
  },
  {
    en: ['In Facebook’s memcache design, leases address which two problems?', 'Stale sets and thundering herds', 'Hot keys and cold cluster starts', 'Eviction storms and hot keys', 'Replica lag and split brain'],
    es: ['¿Qué dos problemas resuelven los leases en el diseño de memcache de Facebook?', 'Sets obsoletos y thundering herds', 'Hot keys y arranques en frío', 'Tormentas de evicción y hot keys', 'Lag de réplicas y split brain'],
  },
  {
    en: ['With probabilistic early expiration (XFetch), when does a client recompute a cached value?', 'Randomly before TTL, likelier near expiry', 'Exactly at TTL, via an elected leader', 'After a fixed share of the TTL elapses', 'When the key’s hit rate drops'],
    es: ['¿Cuándo recalcula un cliente un valor en cache con expiración temprana probabilística (XFetch)?', 'Al azar antes del TTL, más hacia el final', 'Justo al vencer el TTL, vía un líder electo', 'Tras transcurrir un porcentaje fijo del TTL', 'Cuando baja el hit rate de la key'],
  },
  {
    en: ['With a B-tree index on (a, b), which query still needs an explicit sort?', 'WHERE a > ? ORDER BY b', 'WHERE a = ? ORDER BY b', 'ORDER BY a, b', 'WHERE a = ? ORDER BY b DESC'],
    es: ['¿Con un índice B-tree en (a, b), qué consulta aún requiere un sort explícito?', 'WHERE a > ? ORDER BY b', 'WHERE a = ? ORDER BY b', 'ORDER BY a, b', 'WHERE a = ? ORDER BY b DESC'],
  },
  {
    en: ['Why can a PostgreSQL index-only scan still read heap pages?', 'Pages not marked all-visible', 'Index lacks the filtered columns', 'INCLUDE columns are not stored', 'B-tree leaves hold no key values'],
    es: ['¿Por qué un index-only scan de PostgreSQL aún puede leer páginas del heap?', 'Páginas no marcadas como all-visible', 'Al índice le faltan columnas filtradas', 'Las columnas INCLUDE no se guardan', 'Las hojas del B-tree no guardan claves'],
  },
  {
    en: ['Versus B-trees, what do LSM-trees typically pay for their higher write throughput?', 'Higher read amplification', 'Weaker durability guarantees', 'No support for ordered range scans', 'Slower crash recovery'],
    es: ['¿Frente a los B-trees, con qué pagan típicamente los LSM-trees su mayor throughput de escritura?', 'Mayor amplificación de lectura', 'Garantías de durabilidad más débiles', 'Sin soporte para range scans ordenados', 'Recuperación más lenta tras un crash'],
  },
  {
    en: ['What can vector clocks detect that Lamport timestamps cannot?', 'That two events are concurrent', 'A total order over all events', 'Physical clock skew between nodes', 'That a message was lost'],
    es: ['¿Qué detectan los vector clocks que los timestamps de Lamport no?', 'Que dos eventos son concurrentes', 'Un orden total de todos los eventos', 'El desfase físico entre relojes', 'Que se perdió un mensaje'],
  },
  {
    en: ['What properties must the merge function of a state-based CRDT have?', 'Commutative, associative, idempotent', 'Commutative, associative, invertible', 'Associative, idempotent, totally ordered', 'Commutative, idempotent, timestamped'],
    es: ['¿Qué propiedades debe tener la función merge de un CRDT basado en estado?', 'Conmutativa, asociativa, idempotente', 'Conmutativa, asociativa, invertible', 'Asociativa, idempotente, con orden total', 'Conmutativa, idempotente, con timestamps'],
  },
  {
    en: ['In an OR-Set, a concurrent add and remove of the same element results in:', 'The element present (add wins)', 'The element absent (remove wins)', 'Whichever has the later timestamp', 'A conflict surfaced to the app'],
    es: ['¿Qué resulta en un OR-Set ante un add y un remove concurrentes del mismo elemento?', 'El elemento queda (gana el add)', 'El elemento sale (gana el remove)', 'Gana el de timestamp más reciente', 'Un conflicto que resuelve la app'],
  },
  {
    en: ['Why does Spanner wait out TrueTime uncertainty before making a commit visible?', 'So timestamps respect real-time order', 'To let Paxos replicate to every zone', 'To batch commits for higher throughput', 'To safely renew the Paxos leader lease'],
    es: ['¿Por qué Spanner espera la incertidumbre de TrueTime antes de hacer visible un commit?', 'Para respetar el orden en tiempo real', 'Para que Paxos llegue a todas las zonas', 'Para agrupar commits y ganar throughput', 'Para renovar con seguridad el lease del líder'],
  },
  {
    en: ['A lock holder pauses (GC) past its lease, then writes anyway. What prevents corruption?', 'Fencing tokens checked by storage', 'Much shorter lease timeouts on every lock', 'Redlock across five independent Redis nodes', 'More frequent heartbeats from the client'],
    es: ['¿Qué evita corrupción si el dueño de un lock se pausa (GC) más allá de su lease y luego escribe?', 'Fencing tokens validados por el storage', 'Timeouts de lease mucho más cortos', 'Redlock en cinco nodos Redis independientes', 'Heartbeats más frecuentes desde el cliente'],
  },
  {
    en: ['A job is 95% parallelizable. Per Amdahl’s law, roughly what speedup on 20 cores?', 'About 10x', 'About 19x', 'About 20x', 'About 5x'],
    es: ['¿Qué speedup aproximado da la ley de Amdahl en 20 núcleos para un trabajo 95% paralelizable?', 'Cerca de 10x', 'Cerca de 19x', 'Cerca de 20x', 'Cerca de 5x'],
  },
  {
    en: ['Why can a Raft leader answering reads from local state return stale data?', 'It may be deposed without knowing yet', 'Reads bypass the state machine', 'Its snapshot may be out of date', 'Log compaction drops recent writes'],
    es: ['¿Por qué un líder Raft que responde lecturas desde su estado local puede devolver datos viejos?', 'Pudo ser destituido sin saberlo aún', 'Las lecturas no pasan por la state machine', 'Su snapshot puede estar desactualizado', 'La compactación borra writes recientes'],
  },
  {
    en: ['In the CAP theorem’s formal definition, "availability" means:', 'Every live node answers every request', 'The service meets its uptime SLO', 'A majority of nodes can serve reads', 'Some replica answers within a timeout'],
    es: ['¿Qué significa "disponibilidad" en la definición formal del teorema CAP?', 'Todo nodo vivo responde a todo request', 'El servicio cumple su SLO de uptime', 'Una mayoría de nodos puede servir lecturas', 'Alguna réplica responde antes del timeout'],
  },
  {
    en: ['"Customer" means different things to Billing and to Support. In DDD, this is:', 'Expected: each context owns its model', 'A smell: unify into one canonical model', 'Solvable only with a shared kernel', 'A sign the contexts should merge'],
    es: ['¿Qué es en DDD que "Cliente" signifique cosas distintas en Facturación y en Soporte?', 'Normal: cada contexto es dueño de su modelo', 'Un smell: unificar en un modelo canónico', 'Algo que solo resuelve un shared kernel', 'Señal de que los contextos deben fusionarse'],
  },
  {
    en: ['Per DDD aggregate design rules, a single transaction should usually modify:', 'Exactly one aggregate instance', 'All aggregates in the bounded context', 'One aggregate type, many instances', 'Any aggregates sharing a root'],
    es: ['¿Según las reglas de diseño de agregados en DDD, qué debería modificar normalmente una transacción?', 'Exactamente una instancia de agregado', 'Todos los agregados del bounded context', 'Un tipo de agregado, varias instancias', 'Agregados que comparten una raíz'],
  },
  {
    en: ['In hexagonal architecture, who defines the port interfaces?', 'The application core', 'The driven adapters', 'The infrastructure layer', 'The web framework'],
    es: ['¿Quién define las interfaces de los ports en la arquitectura hexagonal?', 'El núcleo de la aplicación', 'Los adapters secundarios', 'La capa de infraestructura', 'El framework web'],
  },
  {
    en: ['What is essential to a strangler-fig migration?', 'A facade routing per capability', 'A full rewrite released all at once', 'Freezing all legacy code changes', 'Dual-writing every table forever'],
    es: ['¿Qué es esencial en una migración strangler fig?', 'Una fachada que enruta por capacidad', 'Reescribir todo y lanzarlo de una vez', 'Congelar todo cambio en el legacy', 'Escritura doble de cada tabla siempre'],
  },
  {
    en: ['What is the "inverse Conway maneuver"?', 'Shaping teams to get a target architecture', 'Shaping architecture to mirror the teams', 'Splitting a monolith by database tables', 'Reorganizing teams after each release'],
    es: ['¿Qué es la "maniobra inversa de Conway"?', 'Moldear equipos para lograr la arquitectura', 'Diseñar la arquitectura según los equipos', 'Partir un monolito por tablas de la base', 'Reorganizar equipos tras cada release'],
  },
  {
    en: ['A pool has 20 DB connections and each query holds one for 40 ms. Max sustainable throughput?', '500 queries/s', '800 queries/s', '50 queries/s', '2,000 queries/s'],
    es: ['¿Cuál es el throughput máximo sostenible con un pool de 20 conexiones si cada query ocupa una por 40 ms?', '500 queries/s', '800 queries/s', '50 queries/s', '2000 queries/s'],
  },
  {
    en: ['Which Universal Scalability Law term can make throughput fall as you add nodes?', 'Coherency (crosstalk) cost', 'Contention (serial) cost', 'Queueing delay per node', 'Network bandwidth limits'],
    es: ['¿Qué término de la Universal Scalability Law puede hacer que el throughput baje al agregar nodos?', 'Costo de coherencia (crosstalk)', 'Costo de contención (serial)', 'Retraso de encolamiento por nodo', 'Límites de ancho de banda de red'],
  },
  {
    en: ['Why do circuit breakers that trip on error rate also require a minimum request volume?', 'To avoid tripping on tiny samples', 'To limit half-open probe traffic', 'To stop retry storms upstream', 'To keep p99 latency stable'],
    es: ['¿Por qué un circuit breaker que abre por tasa de error también exige un volumen mínimo de requests?', 'Para no abrirse con muestras diminutas', 'Para limitar las pruebas en half-open', 'Para frenar tormentas de retries arriba', 'Para mantener estable la latencia p99'],
  },
  // Security, platform and ML ops
  {
    en: ['In the OAuth authorization code flow, what attack does PKCE primarily defeat?', 'Stolen authorization code redemption', 'Access token replay at the resource server', 'Refresh token theft from storage', 'Phishing of the user’s password'],
    es: ['¿En el flujo authorization code de OAuth, qué ataque neutraliza principalmente PKCE?', 'Canje de un authorization code robado', 'Replay del access token en el resource server', 'Robo del refresh token del storage', 'Phishing de la contraseña del usuario'],
  },
  {
    en: ['Why is PKCE method S256 preferred over plain?', 'A leaked challenge can’t expose the verifier', 'It makes the authorization code shorter', 'It lets the server skip client authentication', 'It binds the code to the client’s TLS session'],
    es: ['¿Por qué se prefiere el método S256 de PKCE sobre plain?', 'Filtrar el challenge no expone el verifier', 'Hace más corto el authorization code', 'Permite omitir la autenticación del cliente', 'Ata el code a la sesión TLS del cliente'],
  },
  {
    en: ['A JWT library picks the verify algorithm from the token’s alg header. Classic exploit with an RSA key?', 'HS256 token signed with the public key', 'Replaying the token after exp passes', 'Dropping kid to force a default key', 'Re-encoding the payload without padding'],
    es: ['¿Qué exploit clásico aplica si una librería JWT toma el algoritmo del header alg del token y la llave es RSA?', 'Token HS256 firmado con la llave pública', 'Reusar el token después de su exp', 'Quitar kid para forzar una llave default', 'Recodificar el payload sin padding'],
  },
  {
    en: ['Why doesn’t deleting a server session invalidate an already-issued stateless JWT access token?', 'APIs verify it offline until it expires', 'The browser caches the signature', 'The refresh token silently re-signs it', 'The refresh token silently re-signs it later'],
    es: ['¿Por qué borrar la sesión en el servidor no invalida un access token JWT stateless ya emitido?', 'Las APIs lo validan offline hasta que expira', 'El navegador cachea la firma', 'El refresh token lo vuelve a firmar', 'El refresh token lo re-firma en silencio'],
  },
  {
    en: ['In OIDC, which token should a resource server accept as a bearer credential?', 'An access token for its own audience', 'The ID token, since it is signed', 'The refresh token, after introspection', 'Either one, if the issuer matches'],
    es: ['¿En OIDC, qué token debe aceptar un resource server como credencial bearer?', 'Un access token para su propia audience', 'El ID token, porque está firmado', 'El refresh token, tras introspección', 'Cualquiera, si el issuer coincide'],
  },
  {
    en: ['What does the OAuth state parameter primarily defend against?', 'CSRF on the redirect callback', 'Code interception by other apps', 'Token leakage via the Referer header', 'Open redirects in redirect_uri'],
    es: ['¿Contra qué protege principalmente el parámetro state de OAuth?', 'CSRF en el callback de redirección', 'Intercepción del code por otras apps', 'Fuga del token por el header Referer', 'Open redirects en el redirect_uri'],
  },
  {
    en: ['What is the OIDC nonce claim mainly there to prevent?', 'ID token replay or injection', 'Authorization code interception', 'Refresh token reuse after rotation', 'Clickjacking of the consent screen'],
    es: ['¿Qué busca prevenir principalmente el claim nonce de OIDC?', 'Replay o inyección del ID token', 'Intercepción del authorization code', 'Reuso del refresh token tras rotarlo', 'Clickjacking de la pantalla de consentimiento'],
  },
  {
    en: ['With refresh token rotation, an already-used refresh token is presented again. What should the AS do?', 'Revoke the whole token family', 'Issue new tokens and log a warning', 'Reject only that single request', 'Extend the old token’s lifetime'],
    es: ['¿Qué debe hacer el AS si, con rotación de refresh tokens, llega otra vez un refresh token ya usado?', 'Revocar toda la familia de tokens', 'Emitir tokens nuevos y loguear un warning', 'Rechazar solo esa petición', 'Extender la vida del token viejo'],
  },
  {
    en: ['Why must a JWT verifier never fetch keys from the token’s jku header URL without an allowlist?', 'Attackers can point it at their own keys', 'It skips the token’s exp and nbf checks', 'JWKS endpoints can’t be served over HTTPS', 'The kid claim becomes ambiguous to resolve'],
    es: ['¿Por qué un verificador JWT nunca debe traer llaves desde la URL del header jku sin allowlist?', 'El atacante puede apuntarla a sus llaves', 'Se salta la validación de exp y nbf', 'Los endpoints JWKS no pueden usar HTTPS', 'El claim kid se vuelve ambiguo al resolver'],
  },
  {
    en: ['Why should an authorization server match redirect_uri exactly instead of by prefix?', 'Prefix match can send codes to attackers', 'Prefix matching breaks PKCE validation', 'Exact match enables refresh rotation', 'Prefix matching skips the state CSRF check'],
    es: ['¿Por qué el authorization server debe comparar redirect_uri exacto y no por prefijo?', 'El prefijo puede enviar codes a atacantes', 'El prefijo rompe la validación de PKCE', 'El match exacto habilita rotar refresh', 'El prefijo omite el chequeo CSRF de state'],
  },
  {
    en: ['What does DPoP add on top of plain bearer access tokens?', 'Proof of possession of a bound key', 'Encryption of the token payload', 'Automatic silent refresh before expiry', 'Binding of the token to the client IP'],
    es: ['¿Qué le agrega DPoP a los access tokens bearer normales?', 'Prueba de posesión de una llave ligada', 'Cifrado del payload del token', 'Refresh automático antes de expirar', 'Atar el token a la IP del cliente'],
  },
  {
    en: ['What is the main security caveat of TLS 1.3 0-RTT early data?', 'Early data can be replayed', 'It permits downgrade to TLS 1.2 ciphers', 'It forces RSA key exchange', 'It sends the client cert in clear'],
    es: ['¿Cuál es la principal advertencia de seguridad del early data 0-RTT de TLS 1.3?', 'El early data admite replay', 'Permite degradar a cifrados de TLS 1.2', 'Obliga a usar intercambio de llaves RSA', 'Envía el certificado del cliente en claro'],
  },
  {
    en: ['Main operational risk of hard-pinning a leaf certificate in a mobile app?', 'Rotation can brick older app versions', 'It disables TLS session resumption', 'It breaks HTTP/2 connection multiplexing', 'It leaks the pinned hostname via SNI'],
    es: ['¿Principal riesgo operativo de hacer pinning del certificado leaf en una app móvil?', 'Rotar el cert rompe versiones viejas', 'Desactiva la reanudación de sesión TLS', 'Rompe el multiplexing de conexiones HTTP/2', 'Filtra el hostname fijado vía SNI'],
  },
  {
    en: ['A URL fetcher resolves the host, checks the IP is public, then fetches by hostname. What bypass remains?', 'DNS rebinding between check and fetch', 'Reflected XSS in the fetched response body', 'SQL injection in the query string', 'Clickjacking of the preview page'],
    es: ['¿Qué bypass queda si un fetcher de URLs resuelve el host, valida que la IP sea pública y luego pide por hostname?', 'DNS rebinding entre validar y pedir', 'XSS reflejado en el body de la respuesta', 'SQL injection en el query string', 'Clickjacking de la página de preview'],
  },
  {
    en: ['With SameSite=Lax session cookies, which cross-site request still carries the cookie?', 'A top-level GET navigation', 'A cross-site form POST', 'A fetch() with credentials included', 'An iframe loading the app page'],
    es: ['¿Con cookies de sesión SameSite=Lax, qué petición cross-site todavía envía la cookie?', 'Una navegación GET de nivel superior', 'Un POST de formulario cross-site', 'Un fetch() con credentials incluidas', 'Un iframe que carga la app'],
  },
  {
    en: ['An API replies Access-Control-Allow-Origin: * to a credentialed fetch. What does the browser do?', 'Blocks JS from reading the response', 'Sends cookies but strips headers', 'Allows it for same-site origins only', 'Retries it as a simple request'],
    es: ['¿Qué hace el navegador si una API responde Access-Control-Allow-Origin: * a un fetch con credentials?', 'Impide que el JS lea la respuesta', 'Envía cookies pero quita headers', 'Lo permite solo para orígenes same-site', 'Lo reintenta como simple request'],
  },
  {
    en: ['An IAM policy allows s3:* on arn:aws:s3:::logs only (no /*). What happens?', 'Object reads and writes are denied', 'Bucket listing (ListBucket) is denied', 'Everything works as intended', 'Only object deletes are denied'],
    es: ['¿Qué pasa si una política IAM permite s3:* solo sobre arn:aws:s3:::logs (sin /*)?', 'Se niega leer y escribir objetos', 'Se niega listar el bucket (ListBucket)', 'Todo funciona como se espera', 'Solo se niega borrar objetos'],
  },
  {
    en: ['What does an external ID on a cross-account role trust policy mitigate?', 'The confused deputy problem', 'Credential stuffing on the console', 'Token replay across regions', 'Privilege escalation via PassRole'],
    es: ['¿Qué mitiga un external ID en la trust policy de un rol cross-account?', 'El problema del confused deputy', 'Credential stuffing en la consola', 'Replay de tokens entre regiones', 'Escalada de privilegios vía PassRole'],
  },
  {
    en: ['Best way for CI to deploy to a cloud account without long-lived credentials?', 'OIDC federation to short-lived role creds', 'Encrypted access keys in repo secrets', 'Access keys rotated by a weekly cron', 'A shared deploy user protected by MFA'],
    es: ['¿Mejor forma de que el CI despliegue en la nube sin credenciales de larga vida?', 'Federación OIDC a credenciales efímeras', 'Access keys cifradas en los secrets del repo', 'Access keys rotadas por un cron semanal', 'Un usuario de deploy compartido con MFA'],
  },
  {
    en: ['Zero-downtime rotation of a DB password used by many pods hinges on what?', 'Old and new credentials valid in overlap', 'Restarting all pods at the very same instant', 'Shrinking the connection pool to one', 'Rotating only during low traffic'],
    es: ['¿De qué depende rotar sin downtime el password de una DB que usan muchos pods?', 'Que la credencial vieja y la nueva convivan', 'Reiniciar todos los pods en el mismo instante', 'Reducir el pool de conexiones a una', 'Rotar solo en horas de poco tráfico'],
  },
  {
    en: ['Main security win of dynamic, per-lease DB credentials from a secrets manager?', 'Unique, expiring creds per client', 'Passwords never cross the network', 'No database roles are needed at all', 'Secrets survive a manager outage'],
    es: ['¿Principal ventaja de seguridad de credenciales de DB dinámicas por lease?', 'Credenciales únicas y con expiración', 'Los passwords nunca viajan por la red', 'No se necesitan roles en la base de datos', 'Los secrets sobreviven si el manager cae'],
  },
  {
    en: ['A critical CVE drops in a common library. What does an accurate SBOM let you do fast?', 'Find which artifacts ship the library', 'Prove builds were not tampered with', 'Verify each image signature', 'Auto-patch the vulnerable dependency'],
    es: ['¿Qué te permite hacer rápido un SBOM preciso cuando sale un CVE crítico en una librería común?', 'Saber qué artefactos incluyen la librería', 'Probar que los builds no fueron alterados', 'Verificar la firma de cada imagen', 'Parchear la dependencia automáticamente'],
  },
  {
    en: ['What does SLSA build provenance primarily attest about an artifact?', 'How and from which source it was built', 'That no dependency has a known CVE', 'That two people reviewed every change', 'That the image runs as a non-root user'],
    es: ['¿Qué atestigua principalmente la provenance de build de SLSA sobre un artefacto?', 'Cómo y desde qué fuente se construyó', 'Que ninguna dependencia tiene CVEs', 'Que dos personas revisaron cada cambio', 'Que la imagen corre con usuario non-root'],
  },
  {
    en: ['Why should admission policy verify image signatures and deploy by digest, not tag?', 'Tags are mutable; digests are not', 'Digests are smaller to transmit', 'Tag pulls bypass registry TLS checks', 'Digests embed the SBOM'],
    es: ['¿Por qué la admission policy debe verificar firmas y desplegar por digest y no por tag?', 'Los tags son mutables; los digests no', 'Los digests pesan menos al transmitirse', 'El pull por tag se salta el TLS del registry', 'Los digests incluyen el SBOM'],
  },
  {
    en: ['In keyless (Sigstore-style) signing, what replaces a long-lived signing key?', 'A short-lived cert tied to OIDC identity', 'A hardware security key on each dev laptop', 'A shared key stored in the CI vault', 'A PGP key published to a keyserver'],
    es: ['¿En firma keyless (estilo Sigstore), qué reemplaza a la llave de firma de larga vida?', 'Un cert efímero ligado a una identidad OIDC', 'Una llave de hardware en cada laptop de dev', 'Una llave compartida en el vault del CI', 'Una llave PGP publicada en un keyserver'],
  },
  {
    en: ['What does a dependency confusion attack exploit?', 'Public packages shadowing private names', 'Typos in names of popular packages', 'Unpinned transitive version ranges', 'Takeover of a maintainer’s account'],
    es: ['¿Qué explota un ataque de dependency confusion?', 'Un paquete público que tapa a uno privado', 'Typos en nombres de paquetes populares', 'Rangos de versión transitivos sin pin', 'El robo de la cuenta de un maintainer'],
  },
  {
    en: ['Pinning a third-party CI action to a full commit SHA instead of a tag protects against what?', 'A retargeted tag running new code', 'Secrets printed in workflow logs', 'Forks triggering workflows on PRs', 'Runners reusing stale caches'],
    es: ['¿Fijar una action de terceros a un commit SHA completo en vez de un tag protege contra qué?', 'Un tag movido que ejecuta código nuevo', 'Secrets impresos en los logs del workflow', 'Forks que disparan workflows en PRs', 'Runners que reusan caches viejos'],
  },
  {
    en: ['Why is a pull_request_target workflow that checks out and builds the PR head dangerous?', 'Untrusted fork code runs with secrets', 'It skips the repo’s required status checks', 'It auto-merges the pull request', 'It disables branch protection'],
    es: ['¿Por qué es peligroso un workflow pull_request_target que hace checkout y build del head del PR?', 'Código de un fork corre con secrets', 'Omite los status checks requeridos del repo', 'Hace auto-merge del pull request', 'Desactiva la protección de la rama'],
  },
  {
    en: ['In SPIFFE-based zero trust, what does an SVID identify?', 'A workload, not a host or IP', 'The node’s hardware TPM chip', 'A human user’s SSO session', 'A network segment or VLAN'],
    es: ['¿En zero trust basado en SPIFFE, qué identifica un SVID?', 'Un workload, no un host ni una IP', 'El TPM de hardware del nodo', 'La sesión SSO de un usuario', 'Un segmento de red o VLAN'],
  },
  {
    en: ['On a GPU model server, dynamic batching mainly trades what for what?', 'Latency per request for throughput', 'Throughput for lower GPU memory use', 'Accuracy for lower per-request latency', 'GPU memory for lower CPU usage'],
    es: ['¿En un servidor GPU, el dynamic batching principalmente sacrifica qué a cambio de qué?', 'Latencia por request a cambio de throughput', 'Throughput a cambio de menos memoria GPU', 'Precisión a cambio de menos latencia', 'Memoria GPU a cambio de menos CPU'],
  },
  {
    en: ['Why does continuous (in-flight) batching beat static batching for LLM serving?', 'Requests join and leave per decode step', 'It merges prompts into one context', 'It skips the prefill phase entirely', 'It pins each request to its own GPU'],
    es: ['¿Por qué el continuous batching (in-flight) supera al static batching al servir LLMs?', 'Los requests entran y salen en cada paso', 'Fusiona los prompts en un solo contexto', 'Se salta por completo la fase de prefill', 'Asigna a cada request su propia GPU'],
  },
  {
    en: ['An LLM server’s weights fit in VRAM, yet it OOMs at long contexts and high concurrency. Main culprit?', 'The KV cache growing per token', 'Optimizer state kept in memory', 'Gradient checkpoint buffers', 'The tokenizer’s vocab tables'],
    es: ['¿Culpable principal si los pesos de un LLM caben en la VRAM pero hay OOM con contextos largos y alta concurrencia?', 'El KV cache que crece por token', 'El estado del optimizador en memoria', 'Buffers de gradient checkpointing', 'Las tablas de vocabulario del tokenizer'],
  },
  {
    en: ['What problem does paged KV-cache allocation (PagedAttention-style) mainly solve?', 'Fragmented, over-reserved KV memory', 'Slow tokenization of very long prompts', 'Loading weights sharded across many GPUs', 'Softmax overflow in very long sequences'],
    es: ['¿Qué problema resuelve principalmente asignar el KV cache por páginas (estilo PagedAttention)?', 'Memoria KV fragmentada y sobrerreservada', 'Tokenización lenta de prompts muy largos', 'Cargar pesos repartidos entre muchas GPUs', 'Overflow del softmax en secuencias muy largas'],
  },
  {
    en: ['At small batch sizes, which LLM inference phase is compute-bound rather than memory-bandwidth-bound?', 'Prefill of the prompt tokens', 'Decode of each new token', 'Detokenization of the output', 'Eviction from the KV cache'],
    es: ['¿Con batches pequeños, qué fase de inferencia de un LLM está limitada por cómputo y no por memoria?', 'El prefill de los tokens del prompt', 'El decode de cada token nuevo', 'La detokenización de la salida', 'El eviction del KV cache'],
  },
  {
    en: ['Weight-only INT4 quantization mostly speeds up which part of LLM inference at low batch?', 'Memory-bound token decoding', 'Compute-bound prompt prefill', 'Tokenization of the input', 'Streaming bytes to the client'],
    es: ['¿La cuantización INT4 solo de pesos acelera sobre todo qué parte de la inferencia con batch bajo?', 'El decoding, limitado por memoria', 'El prefill, limitado por cómputo', 'La tokenización de la entrada', 'El streaming de bytes al cliente'],
  },
  {
    en: ['Why is CPU utilization a poor autoscaling signal for GPU-backed LLM servers?', 'GPU and queue saturate while CPU idles', 'Pods don’t export CPU metrics', 'CPU only spikes during cold starts', 'Autoscalers can’t read CPU on GPU nodes'],
    es: ['¿Por qué el uso de CPU es mala señal de autoscaling para servidores LLM con GPU?', 'La GPU y la cola se saturan con CPU ociosa', 'Los pods no exportan métricas de CPU', 'La CPU solo sube en los cold starts', 'El autoscaler no lee CPU en nodos GPU'],
  },
  {
    en: ['Why put a long static system prompt before the variable user text?', 'Prefix caching can reuse its KV state', 'It avoids the context length limit', 'It shortens the generated output', 'It bypasses per-minute rate limits'],
    es: ['¿Por qué poner un system prompt largo y estático antes del texto variable del usuario?', 'El prefix caching reutiliza su KV', 'Evita el límite de longitud de contexto', 'Acorta la salida generada', 'Evita los rate limits por minuto'],
  },
  {
    en: ['How does speculative decoding cut LLM latency without changing the target model’s outputs?', 'Draft model proposes; target verifies', 'Similar prompts reuse cached answers', 'Sampling switches to greedy decoding', 'Low-importance attention heads are pruned'],
    es: ['¿Cómo reduce la latencia el speculative decoding sin cambiar las salidas del modelo objetivo?', 'Un modelo chico propone y el grande verifica', 'Prompts similares reusan respuestas en caché', 'El muestreo pasa a greedy decoding', 'Se podan attention heads poco importantes'],
  },
  {
    en: ['A CI eval gate for an LLM prompt change should score the candidate against what?', 'A versioned eval set and a baseline', 'Fresh random samples each run', 'The author’s manual spot checks', 'Live production traffic after deploy'],
    es: ['¿Contra qué debe evaluar un eval gate en CI un cambio de prompt de un LLM?', 'Un eval set versionado y un baseline', 'Muestras aleatorias nuevas en cada run', 'Revisiones manuales del autor', 'Tráfico real de producción tras el deploy'],
  },
  {
    en: ['A well-known bias when an LLM judge compares two answers side by side?', 'Favoring one slot regardless of content', 'Favoring the shorter of the two answers', 'Refusing to score non-English text', 'Ignoring its own system prompt'],
    es: ['¿Sesgo conocido cuando un LLM judge compara dos respuestas lado a lado?', 'Preferir una posición, no el contenido', 'Preferir la más corta de las dos', 'Negarse a calificar texto no inglés', 'Ignorar su propio system prompt'],
  },
  {
    en: ['Why can temperature 0 still give different outputs for the same prompt in production?', 'Batching changes floating-point sum order', 'Temperature 0 still samples top-k', 'The tokenizer is randomized per call', 'The prompt is reordered by caching'],
    es: ['¿Por qué temperature 0 puede dar salidas distintas para el mismo prompt en producción?', 'El batching altera sumas de punto flotante', 'Temperature 0 igual muestrea top-k', 'El tokenizer es aleatorio en cada llamada', 'El caching reordena el prompt'],
  },
  {
    en: ['Input distribution is stable, but P(label | input) has changed. What is this?', 'Concept drift', 'Covariate shift', 'Label leakage', 'Training-serving skew'],
    es: ['¿Qué es esto: la distribución de entrada es estable, pero P(label | input) cambió?', 'Concept drift', 'Covariate shift', 'Label leakage', 'Training-serving skew'],
  },
  {
    en: ['Why must a feature store build training sets with point-in-time joins?', 'To avoid leaking future feature values', 'To cut online lookup latency', 'To dedupe features across teams', 'To compress historical feature snapshots'],
    es: ['¿Por qué un feature store debe armar datasets de entrenamiento con point-in-time joins?', 'Para no filtrar valores futuros de features', 'Para bajar la latencia de lookup online', 'Para deduplicar features entre equipos', 'Para comprimir snapshots de features viejos'],
  },
  {
    en: ['In a shadow deployment of a new model, what happens to its predictions?', 'Logged and compared, never served', 'Served to a small slice of users', 'Served only if the primary fails', 'Averaged with the old model’s output'],
    es: ['¿En un shadow deployment de un modelo nuevo, qué pasa con sus predicciones?', 'Se registran y comparan, nunca se sirven', 'Se sirven a una porción de usuarios', 'Se sirven solo si falla el principal', 'Se promedian con las del modelo viejo'],
  },
  {
    en: ['Docs were re-embedded with a new model but queries still use the old one. Effect on vector search?', 'Similarity scores become meaningless', 'Slight drop, still mostly usable', 'Only query latency increases', 'None, as long as dimensions match'],
    es: ['¿Qué efecto tiene en la búsqueda vectorial re-embeber los documentos con un modelo nuevo si las queries usan el viejo?', 'Los scores de similitud pierden sentido', 'Baja un poco, pero sigue usable', 'Solo aumenta la latencia de las queries', 'Ninguno, si las dimensiones coinciden'],
  },
  {
    en: ['Where should PII redaction run for data sent to a third-party LLM API?', 'Before the request leaves your boundary', 'In the model’s system prompt rules', 'After the response comes back', 'In the vendor’s log retention settings'],
    es: ['¿Dónde debe correr el enmascaramiento de PII para datos enviados a la API de un LLM externo?', 'Antes de que salga de tu perímetro', 'En las reglas del system prompt', 'Después de recibir la respuesta', 'En la retención de logs del proveedor'],
  },
  {
    en: ['Names are swapped for consistent pseudonyms before an LLM call. Main residual privacy risk?', 'Quasi-identifiers can still re-identify', 'The model can reverse the pseudonyms', 'Pseudonyms inflate token costs', 'Pseudonyms break JSON output'],
    es: ['¿Principal riesgo residual si los nombres se cambian por seudónimos consistentes antes de llamar al LLM?', 'Los cuasi-identificadores aún re-identifican', 'El modelo puede revertir los seudónimos', 'Los seudónimos inflan el costo en tokens', 'Los seudónimos rompen la salida JSON'],
  },
  {
    en: ['A regex PII filter misses names written with decomposed accents (e + combining mark). Right fix?', 'Unicode-normalize text before matching', 'Lowercase and trim the text before matching', 'Strip every non-ASCII byte first', 'Raise the regex backtracking limit'],
    es: ['¿Arreglo correcto si un filtro regex de PII no detecta nombres con tildes descompuestas (e + marca combinante)?', 'Normalizar Unicode antes de comparar', 'Pasar a minúsculas y recortar antes', 'Eliminar todos los bytes no ASCII', 'Subir el límite de backtracking del regex'],
  },
  {
    en: ['A RAG agent with tools reads untrusted web pages. Most robust defense against indirect prompt injection?', 'Least-privilege tools plus human approval', 'Telling the model to ignore injections', 'Raising the sampling temperature', 'A keyword blocklist on the prompt'],
    es: ['¿Defensa más robusta contra prompt injection indirecta en un agente RAG con tools que lee webs no confiables?', 'Mínimo privilegio y aprobación humana', 'Pedirle al modelo que ignore inyecciones', 'Subir la temperatura de muestreo', 'Una blocklist de palabras en el prompt'],
  },
  {
    en: ['A model has 32 layers and 8 KV heads of dim 128 (GQA), cached in FP16. How big is its KV cache per token?', '128 KiB', '64 KiB', '512 KiB', '256 KiB'],
    es: ['¿Cuánto ocupa el KV cache por token de un modelo con 32 capas y 8 KV heads de dim 128 (GQA), en FP16?', '128 KiB', '64 KiB', '512 KiB', '256 KiB'],
  },
];
