module.exports=function(app){

app.get('/noticias', function(req,res){

	//var bdconnection = require('../../config/dbconnection.js');

	//var connection=bdconnection();

	var connection=app.config.dbconnection();
	
	connection.query("select * from noticias", function(error, result){
		if (error){
			console.log(error)
		}
		res.render('noticias.ejs',{noticias:result});
	})
});

}