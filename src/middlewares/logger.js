const requestLogger = (req, res, next) => { // middleware funktio, joka loggaa konsoliin kaikki http-pyynnöt, jotka sovellus vastaanottaa. Loggaus sisältää pyynnön metodin, url:n ja mahdollisen body-datan.
  console.log(new Date().toLocaleString('fi-EN'), req.method, req.url);
  if (req.body) {
    console.log('body:', req.body);
  }
  next();
};

export default requestLogger;