var app=require('./config/server');

//var home=require('./app/routes/home.js')(app);

//var noticias=require('./app/routes/noticias.js')(app);

app.listen('3000', function(){
	console.log('Servidor rodando com express');
});
