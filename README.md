# Time Calculator

Built tool for Autodesk Flow Production Tracking (Shotgrid), para tener control de las horas trabajadas en cada task.

## Ejemplo de un proyecto de Shotgrid:

Tenemos la lista de shots para trabajar y sus relativas tasks.

<div align="center">
<img src="/refs/CalcHours2.png" alt="desktop and mobile preview" />
</div>

Para produccion y ayudar así a organizar el schedule, es de muy ayuda saber las horas que el artista ha dedicado por cada task.
Shotgun no tiene esta información, con lo cual desarrollamos un tool que nos pudiera ayudar.
A final de cada día, a cada artista se le abrirà la página web con sus tareas relacionadas. Cada artista está apuntado a una maquina que tiene un IP unico. Esto nos ayuda a identificar que artista está en cada maquina, y poder así abrir la página modificada segun el artista que es, filtrando así solo sus tasks.
El artista puede rellenar las horas que ha estado trabajando en la task:

<div align="center">
<img src="/refs/CalcHours1.png" alt="desktop preview" />
</div>

Una vez pulsa el boton Submit, mandamos la peticion POST y mandamos los datos a Shotgun, mediante la peticion POST:

<div align="center">
<img src="/refs/petitionPOST.png" alt="petition post" />
</div>

Al acabar el submit, tendremos en la plataforma de Shotgrid las horas de cada task reflejadas:

<div align="center">
<img src="/refs/CalcHours3.png" alt="desktop and mobile preview" />
</div>

<div align="center">
<img src="/refs/CalcHours4.png" alt="desktop and mobile preview" />
</div>
