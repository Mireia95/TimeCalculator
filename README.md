# Time Calculator

A tool built for Autodesk Flow Production Tracking (ShotGrid) to keep track of the hours worked on each task.

## Example of a ShotGrid project:

We have a list of shots to work on, along with their corresponding tasks.

<div align="center">
<img src="/refs/CalcHours2.png" alt="desktop and mobile preview" />
</div>

For production, and to help organize the schedule, it is very useful to know how many hours each artist has spent on every task.
ShotGrid does not provide this information by default, so we developed a tool to solve this problem.
At the end of each day, each artist is automatically presented with a web page displaying their assigned tasks. Every artist is assigned to a specific workstation with a unique IP address. This allows us to identify which artist is using each machine and dynamically display a personalized page filtered to show only their tasks.
The artist can then enter the number of hours spent working on each task:

<div align="center">
<img src="/refs/CalcHours1.png" alt="desktop preview" />
</div>

Once they click the Submit button, we send a POST request to ShotGrid containing the submitted data:

<div align="center">
<img src="/refs/petitionPOST.png" alt="petition post" />
</div>

After submitting, the hours worked on each task are recorded and displayed within the ShotGrid platform:

<div align="center">
<img src="/refs/CalcHours3.png" alt="desktop and mobile preview" />
</div>

<div align="center">
<img src="/refs/CalcHours4.png" alt="desktop and mobile preview" />
</div>
