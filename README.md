# Paradym PensionCredential demo
Demo: Issue and verify a pension credential using Paradym

Based on [Paradym API Documentation](https://paradym.id/reference).

Test a [running instance](https://issuer.paradym.pensiondemo.findy.fi/) with the [Paradym wallet](https://github.com/animo/paradym-wallet).

## Run

Put the settings in `config.json` (not in git): `api_key`, `api_base`, `project_name`, `credential_type`, `credential_name`, `credential_description`, `issuer_entity_configuration`, `verifier_entity_configuration`, `server_host`, `issuer_port` and `verifier_port`. An environment variable of the same name overrides a setting.

Then run `npm install` and start the issuer and the verifier with `node issuer.js` and `node verifier.js`.

## Run on a server with pm2

```sh
pm2 start ecosystem.config.cjs
pm2 save
```

After changing `ecosystem.config.cjs`, re-create the apps:

```sh
pm2 delete ecosystem.config.cjs && pm2 start ecosystem.config.cjs && pm2 save
```
