const rows=[
 ['Nmap','Сеть','Порты, версии сервисов и сетевые отчёты.','https://nmap.org/book/man.html','sudo apt install nmap',['Nmap']],
 ['Netcat / Ncat','Сеть','TCP-соединения и listener для лабораторных подключений.','https://nmap.org/ncat/guide/index.html','sudo apt install netcat-openbsd ncat',['Netcat','Ncat']],
 ['Socat','Сеть','Соединяет сокеты, терминалы и потоки данных.','http://www.dest-unreach.org/socat/doc/socat.html','sudo apt install socat',['Socat']],
 ['OpenSSL','Сеть','Диагностика TLS, сертификатов и ключей.','https://docs.openssl.org/master/man1/openssl-s_client/','sudo apt install openssl',['OpenSSL']],
 ['dig / nslookup','Разведка','DNS-запросы и проверка разрешения доменных имён.','https://bind9.readthedocs.io/en/latest/manpages.html','sudo apt install dnsutils',['dig','nslookup']],
 ['whois','Разведка','Публичные регистрационные сведения о домене.','https://github.com/rfc1036/whois','sudo apt install whois',['whois']],
 ['Subfinder','Разведка','Пассивный поиск поддоменов через открытые источники.','https://github.com/projectdiscovery/subfinder','go install -v github.com/projectdiscovery/subfinder/v2/cmd/subfinder@latest',['Subfinder']],
 ['Amass','Разведка','Инвентаризация доменных имён и внешних связей.','https://owasp-amass.com/','sudo apt install amass',['Amass']],
 ['dnsx','Разведка','Массовый DNS-резолвинг своего списка имён.','https://github.com/projectdiscovery/dnsx','go install -v github.com/projectdiscovery/dnsx/cmd/dnsx@latest',['dnsx']],
 ['curl','Веб','HTTP-запросы, заголовки, прокси и передача файлов.','https://curl.se/docs/manpage.html','sudo apt install curl',['curl']],
 ['HTTPie','Веб','Терминальный HTTP-клиент для ручной работы с API.','https://httpie.io/docs/cli','sudo apt install httpie',['HTTPie']],
 ['ffuf','Веб','Поиск путей и параметров с фильтрами ответов.','https://github.com/ffuf/ffuf','go install github.com/ffuf/ffuf/v2@latest',['ffuf']],
 ['Feroxbuster','Веб','Рекурсивный поиск содержимого веб-сервера.','https://epi052.github.io/feroxbuster-docs/','sudo apt install feroxbuster',['Feroxbuster']],
 ['Gobuster','Веб','Поиск директорий и виртуальных хостов по словарю.','https://github.com/OJ/gobuster','go install github.com/OJ/gobuster/v3@latest',['Gobuster']],
 ['WhatWeb','Веб','Определение технологий по HTTP-ответу.','https://github.com/urbanadventurer/WhatWeb','sudo apt install whatweb',['WhatWeb']],
 ['httpx','Веб','HTTP-метаданные, статус, заголовок страницы и технологии.','https://github.com/projectdiscovery/httpx','go install -v github.com/projectdiscovery/httpx/cmd/httpx@latest',['httpx']],
 ['Nuclei','Веб','Проверки по выбранным шаблонам. Пример использует только тег tech.','https://github.com/projectdiscovery/nuclei','go install -v github.com/projectdiscovery/nuclei/v3/cmd/nuclei@latest',['Nuclei']],
 ['Dalfox v3','Веб','Проверка XSS в параметрах запросов.','https://dalfox.hahwul.com/reference/cli/','sudo snap install dalfox',['Dalfox']],
 ['sqlmap','SQL','Проверка SQL-инъекций в URL, POST и сохранённых запросах.','https://github.com/sqlmapproject/sqlmap/wiki/Usage','sudo apt install sqlmap',['sqlmap']],
 ['Burp Suite','Веб','Перехват и ручное повторение HTTP-запросов.','https://portswigger.net/burp/documentation','sudo apt install burpsuite',['Burp Suite']],
 ['OWASP ZAP','Веб','HTTP-прокси и пассивный анализ веб-приложений.','https://www.zaproxy.org/docs/','sudo apt install zaproxy',['OWASP ZAP']],
 ['Wireshark / TShark','Сеть','Захват и анализ сетевого трафика.','https://www.wireshark.org/docs/','sudo apt install wireshark tshark',['Wireshark']],
 ['ldapsearch','Сеть','Чтение LDAP-каталога с разрешённым уровнем доступа.','https://www.openldap.org/software/man.cgi?query=ldapsearch','sudo apt install ldap-utils',['ldapsearch']],
 ['smbclient','Сеть','Список и доступ к SMB-ресурсам.','https://www.samba.org/samba/docs/current/man-html/smbclient.1.html','sudo apt install smbclient',['smbclient']],
 ['Hashcat','Хеши','Локальный аудит стойкости своих тестовых хешей на CPU/GPU.','https://hashcat.net/wiki/','sudo apt install hashcat',['Hashcat']],
 ['John the Ripper','Хеши','Проверка собственных хешей по словарю и локальный potfile.','https://www.openwall.com/john/doc/','sudo apt install john',['John the Ripper']],
 ['Python 3','Файлы','Локальный HTTP-сервер и лабораторные однострочники.','https://docs.python.org/3/library/http.server.html','sudo apt install python3',['Python']],
 ['ExifTool','Файлы','Просмотр метаданных изображений, документов и архивов.','https://exiftool.org/','sudo apt install libimage-exiftool-perl',['ExifTool']],
 ['Gitleaks','Код','Поиск секретов в коде и истории Git.','https://github.com/gitleaks/gitleaks','',['Gitleaks']],
 ['Trivy','Код','Зависимости и конфигурации проекта или контейнерного образа.','https://trivy.dev/latest/docs/','',['Trivy']],
 ['Semgrep','Код','Статический анализ исходников по готовым правилам.','https://semgrep.dev/docs/','python3 -m pip install semgrep',['Semgrep']],
 ['rlwrap','Терминал','История и редактирование строки для терминальных программ.','https://github.com/hanslub42/rlwrap','sudo apt install rlwrap',['rlwrap']]
];
export const TOOLS=rows.map(([name,category,description,url,install,matches],i)=>({id:`software-${i}`,name,category,description,url,install,matches}));
export function extraExamples(tool,v,q,curl){
 const byName={
  'Burp Suite':[{title:'Запуск в Kali',command:'burpsuite',note:'В браузере настройте HTTP-прокси 127.0.0.1:8080.'},{title:'Направить запрос в Burp',command:`${curl} -x http://127.0.0.1:8080 ${q(v.url)}`,note:'Burp должен быть запущен. Для HTTPS настройте доверие к сертификату своего прокси.'}],
  'OWASP ZAP':[{title:'Запуск в Kali',command:'zaproxy',note:'Прокси по умолчанию слушает 127.0.0.1:8080.'},{title:'Запрос через ZAP',command:`${curl} -x http://127.0.0.1:8080 ${q(v.url)}`,note:'Пассивный анализ наблюдает запросы, которые проходят через прокси.'}],
  'Wireshark / TShark':[{title:'Список интерфейсов',command:'tshark -D',note:'Выберите номер своего интерфейса.'},{title:'Захват на первом интерфейсе',command:'tshark -i 1 -a duration:30 -w capture.pcapng',note:'Пишет 30 секунд трафика с выбранного интерфейса. Могут потребоваться права захвата.'}]
 };
 return byName[tool.name]||[];
}
