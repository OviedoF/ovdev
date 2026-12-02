---
title: "Cómo pedirle a tu desarrollador acceso a tu base de datos"
description: "Tu base puede estar en MongoDB Atlas o en un servidor (VPS) propio. En los dos casos tiene que ser tuya. Qué pedir en cada uno, cómo ver tus datos sin programar y un mensaje listo para copiar."
date: 2026-12-02
tags: [mongodb, guías]
---

Si tu sistema tiene clientes, pedidos, turnos o usuarios, todo eso vive en una base de datos. Y muchas veces, sin que nadie lo decida, la cuenta donde está quedó a nombre del desarrollador: si un día se enoja, desaparece o cambia de rubro, tu negocio queda sin sus propios datos. Esta guía es para evitarlo: qué pedir, cómo se ve un acceso bien armado y cómo mirar tus datos vos mismo sin saber programar.

## Primero: ¿dónde está tu base de datos?

Con MongoDB hay dos caminos habituales, y la respuesta cambia lo que tenés que pedir. Preguntale a tu desarrollador cuál es el tuyo:

- **Opción A: en MongoDB Atlas.** Es un servicio en la nube de MongoDB. Ellos se ocupan del servidor, las actualizaciones y, en los planes pagos, las copias de seguridad. Tiene un panel web donde podés ver tus datos.
- **Opción B: en un servidor propio (un VPS).** La base corre dentro de un servidor virtual que se alquila a un proveedor como DigitalOcean, Hetzner o Contabo. Sale más barato y da más control, pero alguien tiene que mantener el servidor, actualizarlo y hacer los backups.

Una aclaración importante para la opción B: **Atlas no muestra las bases que están en tu VPS.** Su panel solo explora los clústeres que viven en Atlas. Para ver una base alojada en tu servidor se usa un programa gratuito, MongoDB Compass, conectado directo al servidor. Si lo que querés es el panel de Atlas, hay que migrar los datos a Atlas, y eso se habla con el desarrollador (más abajo te cuento cómo).

En las dos opciones el principio es el mismo: **la cuenta tiene que estar a tu nombre y la tarjeta tiene que ser la tuya.** El desarrollador entra como invitado.

---

## Opción A: tu base está en Atlas

### Cómo está armado

Atlas se ordena en tres niveles, como carpetas dentro de carpetas:

- **Organización.** Es el nivel más alto, el "dueño". Ahí vive la facturación y quién puede entrar. Acá tiene que estar tu nombre.
- **Proyecto.** Agrupa los recursos de un sistema, por ejemplo "Sistema de turnos".
- **Clúster.** Es la base de datos propiamente dicha: el servidor donde están guardados los datos.

La pregunta clave es: **¿en qué organización está tu clúster?** Si la creó el desarrollador con su email y su tarjeta, el dueño es él. Si la creaste vos, el dueño sos vos y él es un invitado. Las dos situaciones se arreglan, pero conviene saber en cuál estás.

### Qué pedir

1. **Ser Organization Owner.** Es el rol de dueño: podés invitar o sacar gente, ver la facturación y cerrar la cuenta. Si la organización es del desarrollador, que te invite con ese rol; si no quiere ceder la suya, que cree un proyecto nuevo en una organización tuya y migre los datos.
2. **La facturación a tu nombre.** El costo de Atlas es del servicio que usás, no del desarrollador. Si hay un plan pago, la tarjeta es la tuya.
3. **Un acceso para ver tus datos.** Un usuario tuyo que solo pueda leer, para mirar sin riesgo de romper nada.

### Dos tipos de acceso que se confunden

- **Usuarios de Atlas.** Son las personas que entran al panel web con su email. Se manejan desde **Access Manager**. El dueño es *Organization Owner*, el desarrollador suele ser *Project Owner* dentro del proyecto, y alguien que solo mira datos es *Project Data Access Read Only*.
- **Usuarios de la base de datos.** Son las credenciales (usuario y contraseña) que usa la aplicación o una herramienta para conectarse. Se crean en **Database Access**. No son personas: son llaves.

Lo sano es que cada cosa tenga su llave: la aplicación con su usuario de base de datos, el desarrollador con su email de Atlas y vos con el tuyo. Si todos comparten la misma contraseña, el día que alguien se va no hay forma de sacarlo sin cambiarla para todos y romper el sistema.

### Cómo mirar tus datos

**Desde el propio Atlas:**

1. Entrá a [cloud.mongodb.com](https://cloud.mongodb.com) con tu email.
2. Elegí el proyecto y, en tu clúster, tocá **Browse Collections**.
3. Vas a ver las bases y, adentro, las **colecciones**, que son el equivalente a las tablas de una planilla: una de usuarios, una de pedidos, etcétera. Cada fila es un **documento**.

Los nombres de los menús cambian de lugar de vez en cuando, pero el camino es siempre ese: proyecto, clúster, explorar colecciones.

**Con Compass**, si preferís un programa en tu compu (se explica abajo): en tu clúster tocá **Connect**, elegí **Compass** y copiá la dirección que empieza con `mongodb+srv://`. Necesitás un usuario de base de datos de solo lectura (rol *Only read any database*) y tu IP agregada en **Network Access**. Desconfiá si te proponen abrir el acceso a todo internet (`0.0.0.0/0`): funciona, pero deja la puerta abierta.

### Backups en Atlas

El plan gratuito no incluye copias de seguridad automáticas; los planes pagos sí. Preguntá en cuál estás.

---

## Opción B: tu base está en un VPS

### Cómo está armado

Hay dos cosas distintas, y las dos tienen que ser tuyas:

- **La cuenta en el proveedor del VPS** (DigitalOcean, Hetzner, Contabo, etcétera). Es donde se paga el servidor y desde donde se puede encenderlo, apagarlo, hacer snapshots o borrarlo.
- **La base de datos dentro del servidor.** MongoDB instalado en esa máquina, con sus propios usuarios y contraseñas.

El error más común es que el VPS esté en la cuenta del desarrollador. Si pasa eso y desaparece, no tenés ni el servidor ni los datos.

### Qué pedir

1. **La cuenta del proveedor a tu nombre**, con la facturación en tu tarjeta. Si hoy está a nombre del desarrollador, la mayoría de los proveedores permiten transferir el servidor o invitar a otros usuarios al equipo. Que te agregue como dueño o propietario.
2. **Tener la forma de recuperar el control.** No hace falta que sepas entrar al servidor, pero sí que, si el desarrollador no está, otra persona de confianza pueda hacerlo con tu autorización. Eso se logra con la cuenta del proveedor a tu nombre y con una constancia de dónde está cada cosa.
3. **Un usuario de solo lectura en la base**, para mirar tus datos con Compass.
4. **Saber cómo se hacen los backups y dónde se guardan.** Acá nadie los hace solo: tiene que estar armado.

### Cómo mirar tus datos

Para ver una base en un VPS se usa **[MongoDB Compass](https://www.mongodb.com/products/tools/compass)**, un programa gratuito que se instala en tu compu y se ve como un explorador de archivos para tus datos. Necesitás que el desarrollador te pase:

- **Una cadena de conexión** con el usuario de solo lectura, algo como `mongodb://usuario:clave@direccion-del-servidor:27017/`.
- **Una forma segura de llegar al servidor.** Hay dos formas válidas: que el servidor acepte conexiones únicamente desde tu IP, o conectarte a través de un **túnel SSH**, que Compass soporta en sus opciones avanzadas de conexión. El túnel es más seguro porque la base nunca queda expuesta en internet.

Una advertencia que vale por todas: **una base MongoDB no debería ser accesible desde cualquier IP de internet.** Las bases abiertas se encuentran con escáneres automáticos y es un clásico que las secuestren y pidan un rescate. Si tu desarrollador te dice "la dejé abierta para que puedas entrar", pedile que la cierre y use una de las dos formas de arriba.

### ¿Y si querés verla desde Atlas?

No se puede ver directamente, pero se puede **migrar**. Atlas tiene una herramienta de migración en vivo que copia una base de un servidor propio a un clúster nuevo en Atlas, sin cortar el sistema. Es una decisión que se toma entre vos y el desarrollador: Atlas te quita el trabajo de mantener el servidor y te da el panel, pero cuesta más que un VPS.

### Backups en un VPS

Es lo que más se descuida. Preguntá tres cosas: si hay copias de la base, cada cuánto se hacen y **dónde se guardan**. Una copia que está en el mismo servidor no sirve si el servidor se pierde. Tiene que haber al menos una en otro lugar, por ejemplo en un almacenamiento externo o en los snapshots del proveedor.

---

## Seguridad: lo mínimo, en las dos opciones

- **Activá la verificación en dos pasos** en la cuenta de Atlas o del proveedor. El que tiene acceso de dueño puede borrar todo.
- **Las contraseñas no se mandan por WhatsApp ni por mail.** Usá un gestor de contraseñas, o pedí que te las pasen por un medio que se pueda borrar después. Si alguna ya viajó por un chat, cambiala.
- **Mirá, no edites.** Cambiar datos a mano en una base en producción es la forma más rápida de romper algo que anda. Si ves un dato mal, avisale al desarrollador.

## Un mensaje para copiar y mandar

> Hola, ¿cómo andás? Quiero ordenar el acceso a los datos del sistema. Primero, ¿la base está en MongoDB Atlas o en un servidor (VPS)? Según cuál sea, te pido:
>
> **Si está en Atlas:** que la organización quede a mi nombre (que me inviten como Organization Owner con mi email), con la facturación en mi tarjeta si hay plan pago.
>
> **Si está en un VPS:** que la cuenta del proveedor y el servidor queden a mi nombre, con la facturación en mi tarjeta, y que la base no esté abierta a todo internet.
>
> **En los dos casos:** un usuario de solo lectura para ver mis datos con Compass, y que me digas si hay backups, cada cuánto se hacen y dónde se guardan.
>
> No hace falta cambiar nada de cómo anda el sistema. Es para que, si algún día cambia el equipo, los datos sigan siendo míos. Gracias.

Ese mensaje no pide nada raro. Un desarrollador serio lo resuelve en una tarde. Si te pone trabas con algo tan básico, tomalo como una señal.

## Si trabajás conmigo

Cuando hago un sistema, la cuenta (de Atlas o del VPS) se crea desde el principio a tu nombre y yo entro como invitado. Al final del proyecto te dejo un usuario de solo lectura, te muestro cómo mirar tus datos y te explico dónde están los backups. Si ya tenés un sistema armado por otra persona y no sabés de quién es la base, escribime y lo revisamos juntos.
