import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [gokarty, setGokarty] = useState([
    {
      numer: 13,
      typ: "9hp",
      silnik: "spalinowy",
      wymagania: "wzrost",
      jezdzi: "tak",
      usterka: "",
    },
    {
      numer: 18,
      typ: "9hp",
      silnik: "spalinowy",
      wymagania: "wzrost",
      jezdzi: "nie",
      usterka: "Wyciek oleju, przerwody paliwowe, zawieszenie, brak wydechowej rury, komora silnika przegrzewa",
    },
    {
      numer: 2,
      typ: "1.5hp",
      silnik: "elektryczny",
      wymagania: "wzrost, wiek",
      jezdzi: "nie",
      usterka: "Popękane akumulatory",
    },
    {
      numer: 6,
      typ: "6.5hp",
      silnik: "spalinowy",
      wymagania: "wzrost, wiek",
      jezdzi: "nie",
      usterka: "Pedał gazu do regulacji, zacina się",
    },
  ]);

  const zmienStatus = (numerGokartu, nowyStatus) => {
    setGokarty(prevGokarty =>
      prevGokarty.map(gokart =>
        gokart.numer === numerGokartu
          ? {
              ...gokart,
              jezdzi: nowyStatus,
              usterka: nowyStatus === "tak" ? "" : gokart.usterka,
            }
          : gokart
      )
    );
  };

  const zmienUsterke = (numerGokartu, nowaUsterka) => {
    setGokarty(prevGokarty =>
      prevGokarty.map(gokart =>
        gokart.numer === numerGokartu
          ? { ...gokart, usterka: nowaUsterka }
          : gokart
      )
    );
  };

  return (
    <div className="App">
      <h1>Panel pracowników - lista gokartów</h1>

      <table>
        <thead>
          <tr style={{ backgroundColor: '#FFFF00', color: 'black' }}>
            <th>Numer</th>
            <th>Typ</th>
            <th>Silnik</th>
            <th>Wymagania</th>
            <th>Jezdzi</th>
            <th>Usterka</th>
          </tr>
        </thead>

        <tbody>
          {gokarty.map((gokart) => {
            const isBroken = gokart.jezdzi === 'nie';

            return (
              <tr key={gokart.numer}>
                <td>{gokart.numer}</td>
                <td>{gokart.typ}</td>
                <td>{gokart.silnik}</td>
                <td>{gokart.wymagania}</td>

                <td>
                  <select
                    value={gokart.jezdzi}
                    onChange={(e) => zmienStatus(gokart.numer, e.target.value)}
                  >
                    <option value="tak">Tak</option>
                    <option value="nie">Nie</option>
                  </select>
                </td>

                <td>
                  <input
                    type="text"
                    value={gokart.usterka}
                    onChange={(e) => zmienUsterke(gokart.numer, e.target.value)}
                    disabled={!isBroken}
                    placeholder={isBroken ? "Opisz problem" : "Brak"}
                    style={{
                      width: '90%',
                      minWidth: '200px',
                      backgroundColor: isBroken ? 'white' : '#444',
                      color: isBroken ? 'black' : '#aaa',
                      border: isBroken ? '1px solid #ccc' : '1px solid #444'
                    }}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

     

      <a 
        href="https://cartway.pl/" 
        target="_blank" 
        rel="noopener noreferrer"
      >
        <button style={{ marginTop: "20px", padding: "10px 20px" }}>
          Przejdź do strony
        </button>
      </a>

    </div>
  );
}
