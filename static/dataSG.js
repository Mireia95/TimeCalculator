export const getDataSG = () => {
  //Request to retrieve the artists shots
  fetch('/obtener_datos')
    .then((response) => response.json())
    .then((response) => {
      console.log(response)

      if (response.user) {
        const welcome = document.querySelector('.welcome')
        welcome.innerText = `Welcome ${response.user} 🤙`
      }

      if (response.data) {
        console.log(response.data)

        const form = document.getElementById('formData')

        const aux = {} //Object to store the received hours

        for (const project in response.data) {
          const divProject = document.createElement('div')
          divProject.classList.add('project')
          divProject.id = project
          divProject.innerHTML = `
                    <h3> ${project} </h3> 
                    `

          form.append(divProject)

          //get the shot name
          const divShots = document.createElement('div')
          divShots.classList.add('shots')

          const shots = response.data[project]

          for (const shot in shots) {
            //create the shot container, including the shot name, task, and an input field for entering hours
            let imageURL =
              shots[shot][0]['entity']['type'] === 'Asset'
                ? shots[shot][0]['entity.Asset.image']
                : shots[shot][0]['entity.Shot.image']

            if (imageURL === null) {
              imageURL = '/static/assets/notfound.jpg'
            }

            const divShot = document.createElement('div')
            divShot.classList.add('shot')

            const shotCode = document.createElement('div')
            shotCode.classList.add('shotCode')

            shotCode.innerHTML = `
                            <p> ${shots[shot][0]['entity']['type']} </p>
                            <article> 
                             <img src="${imageURL}" alt="shot">
                             <h4> ${shot} </h4>
                            </article>
                        `
            divShot.append(shotCode)

            const tasks = shots[shot] //array of shots and their corresponding tasks

            //iterate through the tasks array
            for (const task of tasks) {
              const divField = document.createElement('div')
              divField.classList.add('divField')
              divField.innerHTML = `
                            <label for="hours"> ${task.content} </label> 
                            <input type="number" step="0.01" name="${task.id}", id="hours" placeholder="0" />
                            `
              divShot.append(divField)
              aux[task.id] = task.sg_hours_worked
                ? parseFloat(task.sg_hours_worked)
                : 0
            }

            divShots.append(divShot)
            divProject.append(divShots)
          }
        }

        //submit button
        const submitButt = document.createElement('button')
        submitButt.type = 'submit'
        submitButt.innerText = 'Submit'

        form.append(submitButt)

        //submit event
        form.addEventListener('submit', (e) => {
          e.preventDefault()
          const body = []

          for (const input of e.target) {
            if (input.tagName !== 'BUTTON') {
              const object = {}
              object['id'] = input.name
              const idInput = input.name
              const aux2 = parseFloat(input.value) + aux[idInput]
              object['sg_hours_worked'] =
                input.value === '' ? aux[idInput] : aux2
              body.push(object)
            }
          }

          //display a confirmation popup
          const popUp = document.createElement('div')
          popUp.classList.add('popup')
          const h4 = document.createElement('h4')
          const p = document.createElement('p')
          const button = document.createElement('button')
          button.innerText = 'OK'
          button.addEventListener('click', (e) => {
            document.querySelector('.popup')?.remove()
            closeWindowFlask()
          })
          popUp.append(h4, p, button)

          //send the data
          fetch('/receive_values', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
          })
            .then((res) => {
              console.log(`Enviado, ${res}`)
              //POPUP TEXT
              h4.innerText = 'Submitted'
              p.innerText = 'Thank you for your collaboration. 😊'

              document.querySelector('main').append(popUp)
            })
            .catch((err) => {
              console.log(err)
              //POPUP TEXT
              h4.innerText = 'Error'
              p.classList.add('pError')
              p.innerText = 'Error. Please contact production team. ❌'

              document.querySelector('main').append(popUp)
            })
        })
      } else {
        document.getElementById('projects').innerHTML = `Error: ${data.error}`
      }
    })
    .catch((error) => {
      const pError = document.createElement('p')
      pError.innerText = `Error: ${error}`
      document.querySelector('main').append(pError)
    })
}

//close the window after submission
const closeWindowFlask = () => {
  console.log('intentamos cerrar')
  fetch('/shutdown').then(() => {
    console.log('cerrada!')
    window.location.href = '/shutdown'
  })
}
