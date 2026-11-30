---
title: "Cómo crear tu cuenta de Google Analytics y darle acceso a tu desarrollador"
description: "Paso a paso para abrir Google Analytics a tu nombre en diez minutos, y las dos cosas que necesita el desarrollador para conectarla a tu web: el ID de medición o un acceso como editor."
date: 2026-11-26
tags: [analytics, guías]
---

Google Analytics te dice cuánta gente entra a tu web, de dónde viene y qué hace. Es gratis y conviene tenerlo desde el primer día, porque los datos empiezan a juntarse recién cuando lo conectás. Lo que no conviene es que la cuenta la cree el desarrollador: tiene que estar a tu nombre, como el dominio. Acá va cómo hacerlo vos, y qué pasarle después a quien te hace la web.

## Lo que necesitás antes de empezar

Una cuenta de Google. Si tu negocio ya usa Gmail o Google Workspace, usá esa, no una personal. Si el día de mañana cambiás de desarrollador o de agencia, la cuenta sigue siendo tuya.

## Crear la cuenta

1. Entrá a [analytics.google.com](https://analytics.google.com) con tu cuenta de Google y tocá **Empezar a medir**.
2. **Nombre de la cuenta.** Poné el nombre de tu negocio. Una cuenta puede tener varias webs adentro, así que no hace falta que sea el nombre del sitio.
3. **Nombre de la propiedad.** Acá sí va el sitio, por ejemplo "Clínica Dental Norte". Elegí la zona horaria y la moneda de tu país. Esto define cómo se cuentan los días y las ventas, y después es molesto de cambiar.
4. **Datos del negocio.** Te pregunta el rubro y el tamaño. Respondé lo que corresponda; no cambia nada técnico.
5. **Objetivos.** Marcá lo que te interese, por ejemplo generar clientes potenciales o medir ventas. Solo arma un panel inicial sugerido.
6. **Plataforma.** Elegí **Web**. Escribí la dirección de tu sitio y un nombre para el flujo de datos, que puede ser el mismo nombre del sitio. Dejá activada la medición mejorada: registra sola los clics a enlaces, las descargas y el desplazamiento, sin configurar nada.
7. Aceptá los términos y listo. Vas a ver una pantalla con instrucciones de instalación. **No tenés que hacer nada de eso.** De ahí en adelante se ocupa el desarrollador.

Si el sitio todavía no existe, podés crear la propiedad igual con el dominio que vas a usar. No pasa nada si los datos empiezan a llegar más adelante.

Si preferís seguir la guía oficial, está en la ayuda de Google: [Configurar Analytics para un sitio web o una app](https://support.google.com/analytics/answer/9304153?hl=es).

## Qué necesita el desarrollador

Hay dos formas, y depende de cuánto quieras que haga.

### Si solo tiene que conectar el sitio: el ID de medición

Es un código que empieza con **G-** seguido de letras y números, por ejemplo G-AB12CD34EF. Con eso alcanza para que las visitas empiecen a contarse. Lo encontrás así:

1. Abajo a la izquierda, tocá el engranaje **Administrar**.
2. En la columna **Propiedad**, entrá a **Flujos de datos** y abrí el flujo de tu sitio.
3. Arriba a la derecha está el **ID de medición**. Copialo y mandáselo.

Con esta opción el desarrollador nunca entra a tu cuenta. Ve lo mismo que vos solo si vos se lo mostrás.

### Si también tiene que configurar qué medir: acceso como editor

Si querés saber cuánta gente te escribe por WhatsApp, completa el formulario o compra, eso hay que configurarlo dentro de Analytics. Para esto el desarrollador necesita entrar a tu propiedad. Se le da acceso así, sin compartir contraseñas:

1. Engranaje **Administrar**, columna **Propiedad**, entrá a **Administración de acceso a la propiedad**.
2. Tocá el **+** arriba a la derecha y elegí **Agregar usuarios**.
3. Escribí el email de Google del desarrollador.
4. En el rol, elegí **Editor**. Es el que permite crear eventos y marcar conversiones. No hace falta darle **Administrador**, que además permite agregar y quitar usuarios, incluido vos.
5. Guardá. Le llega un correo y ya puede entrar.

Cuando el trabajo termina, podés quitarle el acceso desde la misma pantalla, o dejarlo si tenés plan de mantenimiento y seguís trabajando con esa persona.

## Lo que no hace falta mandar

- Tu contraseña de Google. Nunca. Todo lo de arriba se resuelve con el ID o con el acceso por email.
- Capturas de pantalla del panel. Si el desarrollador tiene acceso como editor, ve lo mismo que vos.
- Google Tag Manager. Es otra herramienta que a veces se usa en el medio. Si tu desarrollador la necesita, te va a pedir lo mismo que acá, con los mismos pasos, en [tagmanager.google.com](https://tagmanager.google.com).

## Después de conectarlo

Los datos tardan entre 24 y 48 horas en aparecer en los informes. Para comprobar en el momento que funciona, entrá a **Informes** y después a **Tiempo real** mientras abrís tu web desde el celular: tenés que verte como un usuario activo.

Si te hago la web yo, esto lo revisamos juntos: vos creás la cuenta con esta guía, me pasás el ID o el acceso, y yo lo dejo midiendo lo que importa para tu negocio, no solo las visitas.
