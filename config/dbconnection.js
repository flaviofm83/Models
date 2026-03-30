var mysql=require('mysql');//importação do mysql;
	
	var connMySQL = function(){
		console.log('Conexão com o BD foi estabelecida')
		return mysql.createConnection(
	    {
			host:'localhost',
			user:'root',
			password:'root',
			database:'portal_noticias'
		}

	);//Criação da conexão com o banco de dados;

	}

module.exports=function(){
	console.log('O consign carregou o módulo de conexão com o BD');
	return connMySQL;
}

	

