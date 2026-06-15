from flask import Flask, jsonify, render_template, request
from itertools import groupby
import shotgun_api3

##########################################
# SHOTGUN ################################
##########################################

sg_uri = "https://avv.shotgunstudio.com"
sg_user = "timeShotsArtist"
sg_key = "kxwpkxcwxvte4nrjoa&eqwYwr"
sg = shotgun_api3.Shotgun(sg_uri, script_name=sg_user, api_key=sg_key)

##########################################
# HELP ###################################
##########################################

def get_client_ip():
    if request.headers.getlist("X-Forwarded-For"):
        ip = request.headers.getlist("X-Forwarded-For")[0].split(',')[0]
    else:
        ip = request.remote_addr
    return ip

def extraer_valor(diccionario, clave):
    
    valor = diccionario.get(clave)
    if isinstance(valor, dict):
        # Usamos una tupla única para representar ese diccionario al agrupar
        return valor.get('name')
        # return (valor.get('type'), valor.get('id'))
    return valor

def agrupar_por_multiples(array, claves):
    
    # Ordenamos usando los valores extraídos (ya maneja dicts)
    array.sort(key=lambda x: tuple(extraer_valor(x, clave) for clave in claves))
    
    def agrupar_recursivo(lista, claves_restantes):
        
        if not claves_restantes:
            
            return lista
        
        clave_actual = claves_restantes[0]
        agrupado = {}
        for valor, grupo in groupby(lista, key=lambda x: extraer_valor(x, clave_actual)):
            
            agrupado[valor] = agrupar_recursivo(list(grupo), claves_restantes[1:])
            
        return agrupado
    
    return agrupar_recursivo(array, claves)

##########################################
# FLASK APP ##############################
##########################################

app = Flask(__name__)

@app.route('/', methods=['GET'])
def index():
    
    return render_template('index.html')

@app.route('/obtener_datos', methods=['GET'])
def obtener_datos():
    
    try:
        
        ip_cliente = get_client_ip()
        if not ip_cliente:
            return jsonify({'error':"Error: Cannot obtain user IP"})
                
        user = sg.find_one("HumanUser", [["sg_ip","is",ip_cliente]], ["name"])
        if not user:
            return jsonify({'error':"Error: Cannot obtain User from SG"})
                
        try:
            
            tasks = sg.find("Task", [["task_assignees","is",user], ["sg_status_list", "not_in", ["apr", "omt", "fin", "r-lab", "wtg", "rdy"]], ["project.Project.sg_status","in",["Active", "Bidding"]]], 
                            ["content", 
                             "sg_hours_worked",
                             "entity",
                             "project.Project.name",
                             "entity.Shot.image",
                             "entity.Asset.image", 
                            ])
                        
            grouped = agrupar_por_multiples(tasks, ["project.Project.name", "entity"])            
            return jsonify({'data': grouped, 'user': user["name"]})
        
        except:
            return jsonify({'error':"Error: Cannot retrieve Tasks for that artists"})

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/receive_values', methods=['POST'])
def receiveValues():
    
    try:
    
        data = request.get_json()
        
        for d in data:
            
            updateDict = {"sg_hours_worked": float(d["sg_hours_worked"])}
            sg.update("Task", int(d["id"]), updateDict)
        
        return jsonify({'message': "Shotgrid values updated! :)"})
    
    except Exception as e:
        
        return jsonify({'error': str(e)}), 500
    
@app.route('/shutdown')
def shutdown():
    
    return render_template("close.html")  

##########################################
# MAIN ###################################
##########################################

if __name__ == '__main__':
    
    app.run(debug=True, use_reloader=False)
