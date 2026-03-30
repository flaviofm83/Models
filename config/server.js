var express=require('express');//importação do express;
var consign=require('consign');
var app=express();//execução do express e armazenamento da variável app
app.set('view engine','ejs');//configuração do motor de telas ejs no express
app.set('views', './app/views');//alteração do diretório da pasta views

//consign reconhece todos os arquivos da 
// pasta routes (faz um scan), pega esses módulos  e inclui dentro do servidor app

consign()
.include('app/routes')
.then('config/dbconnection.js')
.then('app/models')
.into(app);




module.exports=app;

