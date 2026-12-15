import { startRoom } from '../js/engine.js';
import { activateCopy, chefLink, clueList, codeBox, scratchTable } from '../js/ui.js';
import { inviteUrl, placeCards, room, santaClues, santaPeople, santaRules } from './data.js';

const ICON = { kvinne: '👩', mann: '👨' };

const renderers = {
  lenke: {
    label: 'Garderobekoden',
    render(el) {
      el.innerHTML = `
        <p>Invitasjonen til julebordet kom som en SMS med bare én lenke. Lenken virker ikke, men det ser ut som
        selve beskjeden er gjemt inne i den.</p>
        <div class="sms"><span class="sms-from">Julebordkomiteen</span>${codeBox(inviteUrl)}</div>
        <p>${chefLink()}</p>
        <p><strong>Hva er koden til garderoben?</strong></p>`;
      activateCopy(el);
    },
  },
  nissen: {
    label: 'Fem forbokstaver, med start fra Anne',
    placeholder: 'F.eks. ABCDE',
    render(el) {
      const names = santaPeople.map((p) => p.navn);
      el.innerHTML = `
        <p>Seks nisser fra regnskapsavdelingen trakk hemmelig nisse i november. Nå skal gavene deles ut, men lappene er borte!
        Heldigvis husker de litt hver.</p>
        <div class="people">${santaPeople.map((p) => `<span>${ICON[p.kjonn]} ${p.navn}</span>`).join('')}</div>
        <div class="card-note"><strong>Reglene for trekningen:</strong>${clueList(santaRules)}</div>
        <p><strong>Dette husker de:</strong></p>
        ${clueList(santaClues)}
        <p><strong>Start med Anne. Skriv forbokstaven til den Anne gir gave til, så forbokstaven til den
        <em>den</em> personen gir gave til, og så videre – til dere har fem bokstaver.</strong></p>
        ${scratchTable({ 'Gir til': names }, names, '📝 Kladd: hvem gir til hvem?')}`;
    },
  },
  bordkort: {
    label: 'Hva serveres til middag?',
    render(el) {
      el.innerHTML = `
        <p>Endelig ved bordet! Menyen står på bordkortene – men datanissen som skrev dem ut, glemte å gjøre om
        tallene til bokstaver.</p>
        <div class="placecards">${placeCards
          .split(' ')
          .map((n) => `<span>${n}</span>`)
          .join('')}</div>
        ${codeBox(placeCards)}
        <p><strong>Hvilken rett blir servert? Svar med ett ord.</strong></p>`;
      activateCopy(el);
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Skål! 🥂</h2>
      <p>Garderoben er åpen, gavene havnet hos riktig nisse og maten står på bordet. Julebordet kan begynne –
      og dere har fortjent første plass i køen til dessertbordet.</p>`;
  },
});
