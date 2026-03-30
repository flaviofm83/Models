module.exports=function(app){

app.get('/noticias', function(req,res){

	//var bdconnection = require('../../config/dbconnection.js');

	//var connection=bdconnection();

	var connection=app.config.dbconnection();
	var noticiasModel=app.app.models.noticiasModel;
	/*
	connection.query("select * from noticias", function(error, result){
		if (error){
			console.log(error)
		}
		res.render('noticias.ejs',{noticias:result});
	})
	*/
	noticiasModel.getNoticias(connection, function(error, result){
		if (error){
			console.log(error)
		}
		res.render('noticias.ejs', {noticias:result});
	});
});

}