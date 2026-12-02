---
title: "Cómo pedirle a tu desarrollador acceso a tu base de datos"
description: "Si tu sistema guarda sus datos en MongoDB Atlas, esa base es tuya. Qué pedir, cómo se ve el acceso correcto, cómo mirar tus datos sin tocar código y un mensaje listo para copiar."
date: 2026-12-02
tags: [mongodb, guías]
---

Si tu sistema tiene clientes, pedidos, turnos o usuarios, todo eso vive en una base de datos. Muchas veces esa base está en MongoDB Atlas, un servicio en la nube. Y muchas veces, sin que nadie lo decida, la cuenta quedó a nombre del desarrollador: si un día se enoja, desaparece o cambia de rubro, tu negocio queda sin sus propios datos. Esta guía es para evitarlo: qué es lo que tenés que pedir, cómo se ve un acceso bien armado y cómo mirar tus datos vos mismo sin saber programar.

## Primero, entender cómo está armado Atlas

Atlas se ordena en tres niveles, como carpetas dentro de carpetas:

- **Organización.** Es el nivel más alto, el "dueño". Ahí vive la facturación y quién puede entrar. Acá tiene que estar tu nombre.
- **Proyecto.** Agrupa los recursos de un sistema. Por ejemplo, el proyecto "Sistema de turnos".
- **Clúster.** Es la base de datos propiamente dicha: el servidor donde están guardados los datos.

La pregunta clave es: **¿en qué organización está tu clúster?** Si la organización la creó el desarrollador con su email y su tarjeta, el dueño es él. Si la creaste vos, el dueño sos vos y él es un invitado. Las dos situaciones se pueden arreglar, pero conviene saber en cuál estás.

## Lo que tenés que pedir (y lo que no)

Pedí estas tres cosas:

1. **Ser Organization Owner.** Es el rol de dueño. Con eso podés invitar o sacar gente, ver la facturación y cerrar la cuenta. Si la organización es del desarrollador, pedile que te invite con ese rol; si no quiere ceder la suya, que cree un proyecto nuevo en una organización tuya y migre los datos.
2. **Que la facturación esté a tu nombre.** El costo de Atlas es del servicio que usás, no del desarrollador. Si hay un plan pago, la tarjeta tiene que ser la tuya. Si usan el plan gratuito, igual conviene que la cuenta sea tuya, porque ese plan tiene límites y tarde o temprano se pasa a uno pago.
3. **Un acceso para ver tus datos.** Un usuario tuyo que solo pueda leer, para que puedas mirar sin riesgo de romper nada.

Lo que **no** tenés que pedir: la contraseña del desarrollador, ni la de la base de datos "para tenerla". No es lo mismo ser dueño que tener todas las llaves a mano. Que seas dueño de la organización alcanza para recuperar el control cuando haga falta.

## Cómo se ve un acceso bien armado

Atlas tiene dos tipos de acceso distintos, y se confunden seguido:

- **Usuarios de Atlas.** Son las personas que entran al panel web con su email. Se manejan desde **Access Manager**. Cada uno tiene un rol: el dueño es *Organization Owner*, el desarrollador suele ser *Project Owner* dentro del proyecto, y alguien que solo mira datos es *Project Data Access Read Only*.
- **Usuarios de la base de datos.** Son las credenciales (usuario y contraseña) que usa la aplicación, o una herramienta, para conectarse. Se crean en **Database Access**. No son personas: son llaves.

Lo sano es que cada cosa tenga su llave. La aplicación usa un usuario de base de datos propio, el desarrollador entra con su email de Atlas y vos entrás con el tuyo. Si todos comparten la misma contraseña, el día que alguien se va no hay forma de sacarlo sin cambiarla para todos y romper el sistema.

## Cómo mirar tus datos sin programar

Hay dos caminos, de más fácil a más completo.

### Desde el propio Atlas

1. Entrá a [cloud.mongodb.com](https://cloud.mongodb.com) con tu email.
2. Elegí el proyecto y, en tu clúster, tocá **Browse Collections**.
3. Vas a ver las bases, y adentro las **colecciones**, que son el equivalente a las tablas de una planilla: una de usuarios, una de pedidos, etcétera. Al abrir una, cada fila es un **documento**.

Podés buscar, filtrar y ordenar. Los nombres de los menús cambian de lugar de vez en cuando, pero el camino es siempre ese: proyecto, clúster, explorar colecciones.

### Con MongoDB Compass

[Compass](https://www.mongodb.com/products/tools/compass) es un programa gratuito de MongoDB que se instala en tu compu y se ve como un explorador de archivos para tus datos. Es más cómodo para revisar mucha información. Para conectarlo necesitás:

1. **Una cadena de conexión.** En tu clúster tocá **Connect**, elegí **Compass** y copiá la dirección que empieza con `mongodb+srv://`. Lleva un usuario y una contraseña de base de datos.
2. **Un usuario de base de datos de solo lectura.** Se crea en **Database Access**, con el rol integrado *Only read any database*. Con ese usuario podés mirar todo y no podés borrar ni cambiar nada. Si se lo pedís al desarrollador, tarda dos minutos.
3. **Tu IP en la lista de acceso.** Atlas bloquea las conexiones de direcciones desconocidas. En **Network Access** hay que agregar la IP desde donde te conectás. Si tu IP cambia seguido, el desarrollador puede agregarla de nuevo cuando haga falta. Desconfiá si alguien te propone abrir el acceso a todo internet (`0.0.0.0/0`): funciona, pero deja la puerta abierta.

## Seguridad: lo mínimo

- **Activá la verificación en dos pasos** en tu cuenta de Atlas. Es el candado más importante de todos: el que tiene acceso de dueño puede borrar todo.
- **Las contraseñas no se mandan por WhatsApp ni por mail.** Usá un gestor de contraseñas, o pedí que te las pasen por un medio que se pueda borrar después. Si alguna ya viajó por un chat, cambiala.
- **Mirá, no edites.** Cambiar datos a mano en una base en producción es la forma más rápida de romper algo que anda. Si ves un dato mal, avisale al desarrollador.

## Y los backups, ¿quién los tiene?

Esta pregunta se hace tarde, cuando ya pasó algo. Preguntala ahora: **¿hay copias de seguridad de mi base, cada cuánto y dónde?** El plan gratuito de Atlas no incluye backups automáticos; los planes pagos sí. Si tus datos son el negocio, tiene que haber una copia que no dependa de una sola cuenta.

## Un mensaje para copiar y mandar

> Hola, ¿cómo andás? Quiero ordenar el acceso a los datos del sistema. Te pido tres cosas:
>
> 1. Que la organización de MongoDB Atlas quede a mi nombre (que me inviten como Organization Owner con mi email), con la facturación en mi tarjeta si hay plan pago.
> 2. Que me crees un usuario de solo lectura para poder ver mis datos desde Compass o desde el panel de Atlas.
> 3. Que me digas si hay backups de la base, cada cuánto se hacen y dónde se guardan.
>
> No hace falta cambiar nada de cómo anda el sistema. Es para que, si algún día cambia el equipo, los datos sigan siendo míos. Gracias.

Ese mensaje no pide nada raro. Un desarrollador serio lo resuelve en una tarde. Si te pone trabas con algo tan básico, tomalo como una señal.

## Si trabajás conmigo

Cuando hago un sistema, la cuenta de Atlas se crea desde el principio a tu nombre y yo entro como invitado. Al final del proyecto te dejo un usuario de solo lectura, te muestro cómo mirar tus datos y te explico dónde están los backups. Si ya tenés un sistema armado por otra persona y no sabés de quién es la base, escribime y lo revisamos juntos.
