fetch('servicios.json')
    .then(response => response.json())
    .then(data => {
        let html = "";
        
        data.forEach(servicio => {
            html += `<h3>${servicio.nombre}: $${servicio.precio}</h3>`;
        });

        document.getElementById('lista-servicios').innerHTML = html;
        console.log("Mis servicios son:", data);
    })
    .catch(error => console.error("Error cargando servicios:", error));