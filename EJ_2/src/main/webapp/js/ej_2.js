let editId;

const videoOverlayId = 'videoOverlayLayer';

function getVideoRowUrl(row) {
    return row.querySelector('p.d-none:last-of-type').textContent.trim();
}

function decorateVideoTitles() {
    document.querySelectorAll('#listGroupVideos h5.bold').forEach((titleElement) => {
        titleElement.style.cursor = 'pointer';
        titleElement.style.textDecoration = 'underline';
    });
}

function closeVideoOverlay() {
    const overlay = document.getElementById(videoOverlayId);
    if (overlay !== null) {
        overlay.remove();
    }
}

function normalizeVideoUrl(url) {
    try {
        const parsedUrl = new URL(url, window.location.href);

        if (parsedUrl.hostname.includes('youtube.com')) {
            if (parsedUrl.pathname === '/watch') {
                const videoId = parsedUrl.searchParams.get('v');
                if (videoId !== null && videoId !== '') {
                    return `https://www.youtube.com/embed/${videoId}`;
                }
            }

            if (parsedUrl.pathname.startsWith('/shorts/')) {
                const videoId = parsedUrl.pathname.split('/')[2];
                if (videoId !== undefined && videoId !== '') {
                    return `https://www.youtube.com/embed/${videoId}`;
                }
            }
        }

        return parsedUrl.toString();
    } catch (error) {
        return url;
    }
}

function openVideoOverlay(url) {
    closeVideoOverlay();
    const embedUrl = normalizeVideoUrl(url);

    const overlay = document.createElement('div');
    overlay.id = videoOverlayId;
    overlay.className = 'position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center';
    overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.75)';
    overlay.style.zIndex = '2000';
    overlay.addEventListener('click', closeVideoOverlay);

    const panel = document.createElement('div');
    panel.className = 'bg-white rounded shadow-lg p-3 position-relative';
    panel.style.width = 'min(92vw, 960px)';
    panel.style.height = 'min(80vh, 540px)';
    panel.addEventListener('click', (event) => event.stopPropagation());

    const closeButton = document.createElement('button');
    closeButton.type = 'button';
    closeButton.className = 'btn btn-danger position-absolute top-0 end-0 m-2';
    closeButton.textContent = 'Cerrar';
    closeButton.addEventListener('click', closeVideoOverlay);

    const iframe = document.createElement('iframe');
    iframe.src = embedUrl;
    iframe.title = 'Video seleccionado';
    iframe.className = 'w-100 h-100 border-0';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;

    panel.appendChild(closeButton);
    panel.appendChild(iframe);
    overlay.appendChild(panel);
    document.body.appendChild(overlay);
}

document.getElementById('listGroupVideos').addEventListener('click', (event) => {
    const titleElement = event.target.closest('h5.bold');
    if (titleElement === null) {
        return;
    }

    const row = titleElement.closest('li');
    if (row === null) {
        return;
    }

    const url = getVideoRowUrl(row);
    if (url !== '') {
        openVideoOverlay(url);
    }
});

async function eliminarVideo(element) {
    try {
        jUtils.showLoading();
        const row = element.closest('li');

        // console.log(row.id);
        // console.log(row.attributes.getNamedItem('id').value);

        const response = await fetch('./delete.jsp', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams({
                id: row.id
            })
        });

        if (!response.ok) {
            const text = await response.text();
            throw new Error(text || response.statusText);
        }

        const insertNewHTMLHere = row.parentNode;
        insertNewHTMLHere.innerHTML = "";

        const html = await response.text();

        insertNewHTMLHere.innerHTML = html;
    } catch (error) {
        alert(error);
    } finally {
        jUtils.hideLoading();
    }
}

async function aceptarBtnEditarVideoFunction() {
    try {
        event.preventDefault();

        let inputTitulo, inputAutor, inputURL, inputCategoria;
        inputTitulo = document.getElementById('inputTitulo');
        inputAutor = document.getElementById('inputAutor');
        inputURL = document.getElementById('inputURL');
        inputCategoria = document.getElementById('inputCategoria');

        if (inputTitulo.value === "" || inputAutor.value === "" || inputURL.value === "" || inputCategoria.value === "" || inputCategoria.value === "Elige una opción") {
            alert("Faltan ingresar datos");
            return;
        }

        jUtils.showLoading();

        console.log(editId);

        const response = await fetch('./edit.jsp', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams({
                id: editId,
                titulo: inputTitulo.value,
                autor: inputAutor.value,
                url: inputURL.value,
                categoria: inputCategoria.value
            })
        });

        if (!response.ok) {
            const text = await response.text();
            throw new Error(text || response.statusText);
        }

        const html = await response.text();

        const currentRow = document.getElementById(String(editId + 1));
        currentRow.outerHTML = html;
        decorateVideoTitles();

        inputTitulo.value = "";
        inputAutor.value = "";
        inputURL.value = "";
        inputCategoria.value = null;
    } catch (error) {
        alert(error);
    } finally {
        const aceptarBtn = document.getElementById('btnAceptar');
        aceptarBtn.removeEventListener("click", aceptarBtnEditarVideoFunction);
        aceptarBtn.addEventListener("click", aceptarBtnCrearVideoFunction);
        jUtils.hideLoading();
    }
}

async function editarVideo(element) {
    try {
        jUtils.showLoading();

        const aceptarBtn = document.getElementById('btnAceptar');
        const row = element.closest('li');
        const id = row.id - 1;
        const dataOfRowToEdit = row.children[0].children[0];

        let titulo, autor, url, categoria;

        titulo = dataOfRowToEdit.children[0].innerHTML;
        autor = dataOfRowToEdit.children[1].innerHTML;
        categoria = dataOfRowToEdit.children[2].innerHTML;
        url = dataOfRowToEdit.children[3].innerHTML;

        document.getElementById('inputTitulo').value = titulo;
        document.getElementById('inputAutor').value = autor;
        document.getElementById('inputURL').value = url;

        document.getElementById('inputCategoria').value = String(categoria);

        aceptarBtn.removeEventListener("click", aceptarBtnCrearVideoFunction);
        editId = id;
        aceptarBtn.addEventListener("click", aceptarBtnEditarVideoFunction);
    } catch (error) {
        alert(error);
    } finally {
        jUtils.hideLoading();
    }
}

document.getElementById('btnCancelar').addEventListener("click", async (event) => {
    try {
        event.preventDefault();

        let inputTitulo, inputAutor, inputURL, inputCategoria;
        inputTitulo = document.getElementById('inputTitulo');
        inputAutor = document.getElementById('inputAutor');
        inputURL = document.getElementById('inputURL');
        inputCategoria = document.getElementById('inputCategoria');

        inputTitulo.value = "";
        inputAutor.value = "";
        inputURL.value = "";
        inputCategoria.value = "Elige una opción";
    } catch (error) {
        alert(error);
    }
})

async function aceptarBtnCrearVideoFunction() {
    try {
        event.preventDefault();

        let inputTitulo, inputAutor, inputURL, inputCategoria;
        inputTitulo = document.getElementById('inputTitulo');
        inputAutor = document.getElementById('inputAutor');
        inputURL = document.getElementById('inputURL');
        inputCategoria = document.getElementById('inputCategoria');

        if (inputTitulo.value === "" || inputAutor.value === "" || inputURL.value === "" || inputCategoria.value === "" || inputCategoria.value === "Elige una opción") {
            alert("Faltan ingresar datos");
            return;
        }

        jUtils.showLoading();

        const response = await fetch('./save.jsp', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams({
                titulo: inputTitulo.value,
                autor: inputAutor.value,
                url: inputURL.value,
                categoria: inputCategoria.value
            })
        });

        if (!response.ok) {
            const text = await response.text();
            throw new Error(text || response.statusText);
        }

        const html = await response.text();

        document.getElementById('listGroupVideos').insertAdjacentHTML('beforeend', html);
        decorateVideoTitles();

        inputTitulo.value = "";
        inputAutor.value = "";
        inputURL.value = "";
        inputCategoria.value = null;
    } catch (error) {
        alert(error);
    } finally {
        jUtils.hideLoading();
    }
}

document.getElementById('btnAceptar').addEventListener("click", aceptarBtnCrearVideoFunction)

decorateVideoTitles();