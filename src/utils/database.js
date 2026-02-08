import mysql from 'mysql2/promise'; //Tuo mysql2/promise moduuli, joka tukee Promises-ominaisuutta
import dotenv from 'dotenv';//Tuo dotenv-moduuli, joka mahdollistaa ympäristömuuttujien käytön .env-tiedostosta

dotenv.config(); //Lataa ympäristömuuttujat .env-tiedostosta

const promisePool = mysql.createPool({ //Luo yhteyspooli MySQL-tietokantaan käyttäen ympäristömuuttujia
  host: process.env.DB_HOST,           
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 10,
});

export default promisePool; //Vie promisePool-objekti, joka voidaan tuoda muihin tiedostoihin tietokantayhteyksien hallintaan
