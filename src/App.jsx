import React from 'react';
import './App.css';

function App() {
    return (
        <div>
            <form>
                <div>
                    <h2>Gegevens</h2>
                    <p>
                        <label htmlFor="form-name">Naam: </label>
                        <input type="text" id="form-name"/>
                    </p>
                    <p>
                        <label htmlFor="form-age">Leeftijd: </label>
                        <input type="number" id="form-age"/>
                    </p>
                </div>
                <div>
                    <h2>Jouw review</h2>
                    <p>
                        <label htmlFor="form-comment">Opmerking: </label>
                        <textarea id="form-comment" placeholder="Wat vond je van het recept?"></textarea>
                    </p>
                    <p>
                        <label htmlFor="form-newsletter">
                            <input type="checkbox" id="form-newsletter"/>
                            Ik schrijf me in voor de nieuwsbrief
                        </label>
                    </p>
                    <p>
                        <button type="submit">Versturen</button>
                    </p>
                </div>
            </form>
        </div>
    );
}

export default App;
