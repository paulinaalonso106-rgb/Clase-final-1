<script>
            document.addEventListener("DOMContentLoaded", () => {
                // Leyenda del radar SVG: clic para mostrar u ocultar cada universidad
    document.querySelectorAll(".radar-qs .item").forEach((item) => {
        item.addEventListener("click", () => {
            const serie = item.dataset.serie;
            document
                .querySelectorAll('.radar-qs .serie[data-serie="' + serie + '"]')
                .forEach((el) => el.classList.toggle("oculta"));
            item.classList.toggle("apagado");
        });
    });

                // Mapa
const map = L.map("map", { closePopupOnClick: false }).setView([40.5597787, 8.3115144], 8); // <-- CAMBIATO: closePopupOnClick

L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",
    { maxZoom: 16, attribution: "Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ" }
).addTo(map);

const sassari = L.marker([40.5597787, 8.3115144])
    .addTo(map)
    .bindPopup(
        "<b>Università degli studi di Sassari</b><br />Dipartimento di Architettura, Design e Urbanistica.",
        { autoClose: false, closeOnClick: false } // <-- NUOVO: così i due popup restano aperti insieme
    )
    .openPopup();

const bologna = L.marker([44.4876888, 11.33014])
    .addTo(map)
    .bindPopup(
        "<b>Università di Bologna</b><br />Dipartimento di Architettura.",
        { autoClose: false, closeOnClick: false } // <-- NUOVO
    )
    .openPopup(); // <-- NUOVO: Bologna ora è aperto come Sassari

// Encuadra ambos puntos (sin línea entre ellos)
map.fitBounds(L.featureGroup([sassari, bologna]).getBounds(), { paddingTopLeft: [40, 130], paddingBottomRight: [40, 40] });
            });
        </script>