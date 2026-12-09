# Lucke Studio | Arquitectura

Sitio estatico en HTML, CSS y JavaScript, preparado para publicarse en GitHub Pages.

## Archivos

- `index.html`: estructura y contenido del sitio.
- `assets/css/styles.css`: estilos responsive y componentes visuales.
- `assets/js/main.js`: carrusel, menu movil, filtros, fichas de proyectos y mapa.
- `assets/img/`: logotipo, fotografia de perfil e imagenes optimizadas.

## Publicar en GitHub Pages

1. Cree un repositorio nuevo en GitHub.
2. Descomprima el ZIP y cargue **el contenido** de esta carpeta en la raiz del repositorio. No suba la carpeta contenedora `site` como una subcarpeta adicional.
3. Confirme los cambios con un commit en la rama `main`.
4. Entre a `Settings` > `Pages`.
5. En `Build and deployment`, seleccione `Deploy from a branch`.
6. Seleccione la rama `main` y la carpeta `/(root)`, y guarde.
7. GitHub mostrara la direccion publica del sitio cuando termine el despliegue.

## Direccion HTTPS del repositorio

La direccion HTTPS para clonar el repositorio la genera GitHub despues de crearlo. Su formato es:

`https://github.com/USUARIO/NOMBRE-DEL-REPOSITORIO.git`

Esa direccion no es el codigo fuente ni la URL publica de GitHub Pages.

## Dominio personalizado

El proyecto no incluye un archivo `CNAME` para evitar cambiar el dominio actual sin autorizacion. Si decide migrar `www.luckestudio.com` a GitHub Pages, configure primero el dominio personalizado en `Settings` > `Pages` y actualice los registros DNS en el proveedor del dominio. No cambie los DNS si desea conservar el sitio publicado en el servicio actual.

## Contenido y recursos

Las imagenes de Villa Ines, Minimarket, Recipientes de Biodiversidad, Tejer para Regenerar, Ninos de Papel, Serendipia Faenza y Parque El Lienzo de Agua fueron extraidas y optimizadas a partir del PDF del portafolio compartido. Los proyectos Carcel Eron Riohacha y Modulos Multifuncionales El Campin se incluyen con ilustraciones provisionales; sustituya esos dos archivos SVG por los renders o fotografias definitivas cuando los tenga.

El mapa usa Leaflet y teselas de OpenStreetMap. Requiere conexion a internet para mostrarse.

## Personalizacion

- Cambie los textos en `index.html`.
- Actualice la informacion y las fichas de proyectos en `assets/js/main.js`.
- Reemplace imagenes conservando los nombres de archivo o actualice las rutas correspondientes.
- Los datos de contacto estan en la seccion `#contacto` de `index.html`.
