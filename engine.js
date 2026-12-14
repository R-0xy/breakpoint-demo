importScripts('./runtime/pyodide.js')
async function boot(){
  const base = new URL('./runtime/',self.location.href)
  const [py, engine] = await Promise.all([loadPyodide({indexURL:base.href}),fetch(new URL('engine.zip',base)).then(r=>r.arrayBuffer())])
  py.unpackArchive(engine,'zip',{extractDir:'/app'})
  py.runPython(`
import sys,json
sys.path[:0]=['/app','/app/src']
from breakpoint_api.orchestrator import ChaosOrchestrator, OrchestratorError, _agentarts
_agentarts()['main_input']()
console_engine=ChaosOrchestrator()
def process(action,body):
    data=json.loads(body)
    try:
        if action=='attack':
            data['execution_mode']='local_mcp'
            result=console_engine.run_attack(data)
        elif action=='retest':
            result=console_engine.run_retest(data)
        else:
            raise ValueError()
        return json.dumps({'result':result},ensure_ascii=False,allow_nan=False)
    except OrchestratorError as exc:
        return json.dumps({'error':exc.message},ensure_ascii=False)
`)
  const process=py.globals.get('process')
  onmessage=({data})=>{
    try{postMessage(JSON.parse(process(data.action,JSON.stringify(data.body))))}
    catch(err){console.error(err);postMessage({error:'无法完成计算，请检查参数后重试。'})}
  }
  postMessage({ready:true})
}
boot().catch(e=>{console.error(e);postMessage({failed:true})})
