// pm2 process file: pm2 start ecosystem.config.cjs
// Settings and credentials are in config.json (or environment variables of
// the same names), never in this file.
const service = (name, script) => ({
  name,
  script,
  cwd: __dirname,
  exec_mode: 'fork',
  instances: 1,
  // Give up instead of restarting forever if the settings are wrong.
  min_uptime: '10s',
  max_restarts: 5,
  restart_delay: 2000,
  max_memory_restart: '300M',
  // Without this, pm2's own monitoring code swallows errors at startup.
  pmx: false,
  time: true
})

module.exports = {
  apps: [
    service('Paradym issuer', 'issuer.js'), // issuer.paradym.pensiondemo.findy.fi, issuer_port in config.json
    service('Paradym verifier', 'verifier.js') // verifier.paradym.pensiondemo.findy.fi, verifier_port in config.json
  ]
}
