# Práctica de Jorge Ovejas Ramos

## Pasos para correr la aplicacion:

- npm install 
- npm run dev 


## Componentes que he usado:

- Header: con esto me he encargado de la barra superior y el enlace para volver a la pagina inicial (paises del mundo)

- SearchBar: el componente de busqueda en si, filtra paises por nombre.

- RegionFilter: Paises por region (continente) o Todas

- CountryList: Get de los paises y los filtra/gestiona con el useMemo

- CountryCard: Es la tarjeta de cada pais, muestra 3 características y tiene animaciones con el cursor por encima.

## Adicional:

Como comente antes, lo de filtrar por region no era obligatorio, me parecía acertado para las busquedas siempre y cuando el usuario sepa en que continente se encuentra el país

## Errores:

Me encontre con un error que, a pesar de correrme la aplicacion, me dejaba descolocado. Era en el componente RegionFilter, con el select de la parte:
return (
    <select
      aria-label="Filtrar por la region"

Ese select lo tuve que arreglar con ia generativa, la solucion fue poner el label que no habia puesto debido a que, como dice la IA:

"El select aparece en rojo por un error de accesibilidad (no de sintaxis). El error es:

-Select element must have an accessible name: Element has no title attribute-

Esto significa que el <select> no tiene un nombre accesible para lectores de pantalla, lo cual es un problema para usuarios con discapacidad visual.

¿Por qué compila? Es solo una advertencia de ESLint (regla de accesibilidad), no un error de TypeScript, por eso el código funciona pero VS Code lo marca como problema."