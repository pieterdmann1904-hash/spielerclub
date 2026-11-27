# Spielclub

Eine moderne, responsive Vereins-App für Mannschaften, Termine und Anwesenheit.

## Enthalten

- Next.js 15 mit App Router und TypeScript
- Responsive Dashboard-Oberfläche
- Mobile Seitenleiste
- Nächstes Training und eigene Anwesenheitsrückmeldung
- Übersicht zu Terminen und Mannschaftsanwesenheit
- Tailwind CSS und Lucide Icons
- Umgebungsvorlage für PostgreSQL und Authentifizierung

## Entwicklung

```powershell
npm install
npm run dev
```

Die Anwendung ist anschließend unter `http://localhost:3000` erreichbar.

## Weitere Befehle

```powershell
npm run typecheck
npm run build
npm run lint
```

## Geplante Backend-Basis

Die Datei `.env.example` enthält die vorgesehenen Werte für PostgreSQL und NextAuth. PostgreSQL-Migrationen, Authentifizierung und rollenbasierte Zugriffe werden in der nächsten Implementierungsphase angebunden.
