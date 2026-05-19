const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

app.use (express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, 'Public')))
app.set('view engine', 'ejs');

app.get ('/', function (req, res){
    fs.readdir(`./files`, function (err, files) {
    res.render('index', {files: files});
})
});
app.get ('/files/:filename', function (req, res){
    const filename = req.params.filename;
    fs.readFile(`./files/${filename}`, 'utf8', function (err, filedata) {
        res.render('show', {filename:req.params.filename, filedata:filedata});
    });
});
app.get ('/Edit/:filename', function (req, res){
    res.render('edit', {filename:req.params.filename});
    
});
app.get ('/Edit/:filename', function (req, res){
    res.render('edit', {filename:req.params.filename});
    
});
app.post ('/Edit', function (req, res){
   fs.rename(`./files/${req.body['Previous Name']}`, `./files/${req.body['New Name']}`, function (err) {
    res.redirect('/');
    })
});

app.post ('/CreateTask', function (req, res){
    fs.writeFile(`./files/${req.body.Title}.txt`, req.body.Details, function (err) {
        res.redirect('/');
    }) 
});

app.listen(3000, function(){
    console.log("It's working");
});