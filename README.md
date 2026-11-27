# Spatial Profile Studio

Strumento front-end didattico per il workshop sulle competenze spaziali. Il progetto usa Next.js, TypeScript, Recharts e react-pdf.

## Avvio locale

    npm install
    npm run dev

## Verifica

    npm test
    npm run build

La fonte unica dei contenuti di questionari, norme, risposte di L. e soglie è data/spatial_profile_data.json. L’applicazione calcola i risultati dal contenuto delle risposte e non legge expected durante l’esecuzione. I dati modificabili restano nel browser; la condivisione usa il frammento hash dell’URL e non richiede un database.
