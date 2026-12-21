gdjs.MenuCode = {};
gdjs.MenuCode.localVariables = [];
gdjs.MenuCode.idToCallbackMap = new Map();
gdjs.MenuCode.forEachIndex2 = 0;

gdjs.MenuCode.forEachObjects2 = [];

gdjs.MenuCode.forEachTemporary2 = null;

gdjs.MenuCode.forEachTotalCount2 = 0;

gdjs.MenuCode.GDTabelaObjects1= [];
gdjs.MenuCode.GDTabelaObjects2= [];
gdjs.MenuCode.GDTabelaObjects3= [];
gdjs.MenuCode.GDTabelaObjects4= [];
gdjs.MenuCode.GDBolumKartiObjects1= [];
gdjs.MenuCode.GDBolumKartiObjects2= [];
gdjs.MenuCode.GDBolumKartiObjects3= [];
gdjs.MenuCode.GDBolumKartiObjects4= [];
gdjs.MenuCode.GDToplamYildizObjects1= [];
gdjs.MenuCode.GDToplamYildizObjects2= [];
gdjs.MenuCode.GDToplamYildizObjects3= [];
gdjs.MenuCode.GDToplamYildizObjects4= [];
gdjs.MenuCode.GDToplamYazisiObjects1= [];
gdjs.MenuCode.GDToplamYazisiObjects2= [];
gdjs.MenuCode.GDToplamYazisiObjects3= [];
gdjs.MenuCode.GDToplamYazisiObjects4= [];
gdjs.MenuCode.GDKartNoObjects1= [];
gdjs.MenuCode.GDKartNoObjects2= [];
gdjs.MenuCode.GDKartNoObjects3= [];
gdjs.MenuCode.GDKartNoObjects4= [];
gdjs.MenuCode.GDKartYildiziObjects1= [];
gdjs.MenuCode.GDKartYildiziObjects2= [];
gdjs.MenuCode.GDKartYildiziObjects3= [];
gdjs.MenuCode.GDKartYildiziObjects4= [];
gdjs.MenuCode.GDAsfaltObjects1= [];
gdjs.MenuCode.GDAsfaltObjects2= [];
gdjs.MenuCode.GDAsfaltObjects3= [];
gdjs.MenuCode.GDAsfaltObjects4= [];
gdjs.MenuCode.GDAdaObjects1= [];
gdjs.MenuCode.GDAdaObjects2= [];
gdjs.MenuCode.GDAdaObjects3= [];
gdjs.MenuCode.GDAdaObjects4= [];
gdjs.MenuCode.GDAgacObjects1= [];
gdjs.MenuCode.GDAgacObjects2= [];
gdjs.MenuCode.GDAgacObjects3= [];
gdjs.MenuCode.GDAgacObjects4= [];
gdjs.MenuCode.GDArabaObjects1= [];
gdjs.MenuCode.GDArabaObjects2= [];
gdjs.MenuCode.GDArabaObjects3= [];
gdjs.MenuCode.GDArabaObjects4= [];
gdjs.MenuCode.GDIkonSesObjects1= [];
gdjs.MenuCode.GDIkonSesObjects2= [];
gdjs.MenuCode.GDIkonSesObjects3= [];
gdjs.MenuCode.GDIkonSesObjects4= [];
gdjs.MenuCode.GDYolOkuObjects1= [];
gdjs.MenuCode.GDYolOkuObjects2= [];
gdjs.MenuCode.GDYolOkuObjects3= [];
gdjs.MenuCode.GDYolOkuObjects4= [];


gdjs.MenuCode.eventsList0 = function(runtimeScene) {

};gdjs.MenuCode.eventsList1 = function(runtimeScene) {

{


const repeatCount3 = gdjs.evtTools.variable.getVariableChildCount(runtimeScene.getGame().getVariables().getFromIndex(7));
for (let repeatIndex3 = 0;repeatIndex3 < repeatCount3;++repeatIndex3) {

let isConditionTrue_0 = false;
if (true)
{
{gdjs.evtTools.storage.readNumberFromJSONFile("ParkUstasi", "Yildiz" + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber()), runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(7).getChild(runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber()));
}
{gdjs.evtTools.storage.readNumberFromJSONFile("ParkUstasi", "Rekor" + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber()), runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(8).getChild(runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber()));
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(0);
}
{gdjs.evtTools.storage.readNumberFromJSONFile("ParkUstasi", "SesKapali", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(2).setBoolean(false);
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getGame().getVariables().getFromIndex(3).setBoolean(true);
}
}

}


};gdjs.MenuCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.storage.elementExistsInJSONFile("ParkUstasi", "AcikBolum");
}
if (isConditionTrue_0) {
{gdjs.evtTools.storage.readNumberFromJSONFile("ParkUstasi", "AcikBolum", runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(1));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.MenuCode.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.MenuCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(0);
}

{ //Subevents
gdjs.MenuCode.eventsList2(runtimeScene);} //End of subevents
}

}


};gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDKartNoObjects2Objects = Hashtable.newFrom({"KartNo": gdjs.MenuCode.GDKartNoObjects2});
gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDKartYildiziObjects3Objects = Hashtable.newFrom({"KartYildizi": gdjs.MenuCode.GDKartYildiziObjects3});
gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDArabaObjects3Objects = Hashtable.newFrom({"Araba": gdjs.MenuCode.GDArabaObjects3});
gdjs.MenuCode.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.MenuCode.GDBolumKartiObjects2, gdjs.MenuCode.GDBolumKartiObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDBolumKartiObjects3.length;i<l;++i) {
    if ( gdjs.MenuCode.GDBolumKartiObjects3[i].getVariableNumber(gdjs.MenuCode.GDBolumKartiObjects3[i].getVariables().getFromIndex(0)) <= runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDBolumKartiObjects3[k] = gdjs.MenuCode.GDBolumKartiObjects3[i];
        ++k;
    }
}
gdjs.MenuCode.GDBolumKartiObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.MenuCode.GDBolumKartiObjects3 */
gdjs.MenuCode.GDArabaObjects3.length = 0;

gdjs.MenuCode.GDKartYildiziObjects3.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDKartYildiziObjects3Objects, (( gdjs.MenuCode.GDBolumKartiObjects3.length === 0 ) ? 0 :gdjs.MenuCode.GDBolumKartiObjects3[0].getCenterXInScene()) - 54, (( gdjs.MenuCode.GDBolumKartiObjects3.length === 0 ) ? 0 :gdjs.MenuCode.GDBolumKartiObjects3[0].getPointY("")) + 226, "");
}
{for(var i = 0, len = gdjs.MenuCode.GDKartYildiziObjects3.length ;i < len;++i) {
    gdjs.MenuCode.GDKartYildiziObjects3[i].setZOrder(8);
}
}
{for(var i = 0, len = gdjs.MenuCode.GDKartYildiziObjects3.length ;i < len;++i) {
    gdjs.MenuCode.GDKartYildiziObjects3[i].getBehavior("Animation").setAnimationName("y" + gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(7).getChild(((gdjs.MenuCode.GDBolumKartiObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.MenuCode.GDBolumKartiObjects3[0].getVariables()).getFromIndex(0).getAsNumber() - 1).getAsNumber()));
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDArabaObjects3Objects, (( gdjs.MenuCode.GDBolumKartiObjects3.length === 0 ) ? 0 :gdjs.MenuCode.GDBolumKartiObjects3[0].getCenterXInScene()) - 42, (( gdjs.MenuCode.GDBolumKartiObjects3.length === 0 ) ? 0 :gdjs.MenuCode.GDBolumKartiObjects3[0].getPointY("")) + 155, "");
}
{for(var i = 0, len = gdjs.MenuCode.GDArabaObjects3.length ;i < len;++i) {
    gdjs.MenuCode.GDArabaObjects3[i].setZOrder(8);
}
}
{for(var i = 0, len = gdjs.MenuCode.GDArabaObjects3.length ;i < len;++i) {
    gdjs.MenuCode.GDArabaObjects3[i].getBehavior("Animation").setAnimationName(runtimeScene.getGame().getVariables().getFromIndex(5).getChild(((gdjs.MenuCode.GDBolumKartiObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.MenuCode.GDBolumKartiObjects3[0].getVariables()).getFromIndex(0).getAsNumber() - 1).getAsString());
}
}
{for(var i = 0, len = gdjs.MenuCode.GDArabaObjects3.length ;i < len;++i) {
    gdjs.MenuCode.GDArabaObjects3[i].getBehavior("Scale").setScale(0.72);
}
}
{for(var i = 0, len = gdjs.MenuCode.GDArabaObjects3.length ;i < len;++i) {
    gdjs.MenuCode.GDArabaObjects3[i].setAngle(270);
}
}
{for(var i = 0, len = gdjs.MenuCode.GDArabaObjects3.length ;i < len;++i) {
    gdjs.MenuCode.GDArabaObjects3[i].setPosition(gdjs.MenuCode.GDArabaObjects3[i].getX() +((( gdjs.MenuCode.GDBolumKartiObjects3.length === 0 ) ? 0 :gdjs.MenuCode.GDBolumKartiObjects3[0].getCenterXInScene()) - (gdjs.MenuCode.GDArabaObjects3[i].getPointX("Orta"))),gdjs.MenuCode.GDArabaObjects3[i].getY() +((( gdjs.MenuCode.GDBolumKartiObjects3.length === 0 ) ? 0 :gdjs.MenuCode.GDBolumKartiObjects3[0].getPointY("")) + 155 - (gdjs.MenuCode.GDArabaObjects3[i].getPointY("Orta"))));
}
}
}

}


{

gdjs.copyArray(gdjs.MenuCode.GDBolumKartiObjects2, gdjs.MenuCode.GDBolumKartiObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDBolumKartiObjects3.length;i<l;++i) {
    if ( gdjs.MenuCode.GDBolumKartiObjects3[i].getVariableNumber(gdjs.MenuCode.GDBolumKartiObjects3[i].getVariables().getFromIndex(0)) > runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDBolumKartiObjects3[k] = gdjs.MenuCode.GDBolumKartiObjects3[i];
        ++k;
    }
}
gdjs.MenuCode.GDBolumKartiObjects3.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.MenuCode.GDKartNoObjects2, gdjs.MenuCode.GDKartNoObjects3);

{for(var i = 0, len = gdjs.MenuCode.GDKartNoObjects3.length ;i < len;++i) {
    gdjs.MenuCode.GDKartNoObjects3[i].getBehavior("Opacity").setOpacity(110);
}
}
}

}


};gdjs.MenuCode.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("BolumKarti"), gdjs.MenuCode.GDBolumKartiObjects1);

for (gdjs.MenuCode.forEachIndex2 = 0;gdjs.MenuCode.forEachIndex2 < gdjs.MenuCode.GDBolumKartiObjects1.length;++gdjs.MenuCode.forEachIndex2) {
gdjs.MenuCode.GDKartNoObjects2.length = 0;

gdjs.MenuCode.GDBolumKartiObjects2.length = 0;


gdjs.MenuCode.forEachTemporary2 = gdjs.MenuCode.GDBolumKartiObjects1[gdjs.MenuCode.forEachIndex2];
gdjs.MenuCode.GDBolumKartiObjects2.push(gdjs.MenuCode.forEachTemporary2);
let isConditionTrue_0 = false;
if (true) {
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDKartNoObjects2Objects, (( gdjs.MenuCode.GDBolumKartiObjects2.length === 0 ) ? 0 :gdjs.MenuCode.GDBolumKartiObjects2[0].getCenterXInScene()), (( gdjs.MenuCode.GDBolumKartiObjects2.length === 0 ) ? 0 :gdjs.MenuCode.GDBolumKartiObjects2[0].getPointY("")) + 28, "");
}
{for(var i = 0, len = gdjs.MenuCode.GDKartNoObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDKartNoObjects2[i].setZOrder(8);
}
}
{for(var i = 0, len = gdjs.MenuCode.GDKartNoObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDKartNoObjects2[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(((gdjs.MenuCode.GDBolumKartiObjects2.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.MenuCode.GDBolumKartiObjects2[0].getVariables()).getFromIndex(0).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.MenuCode.GDKartNoObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDKartNoObjects2[i].setCenterXInScene((( gdjs.MenuCode.GDBolumKartiObjects2.length === 0 ) ? 0 :gdjs.MenuCode.GDBolumKartiObjects2[0].getCenterXInScene()));
}
}

{ //Subevents: 
gdjs.MenuCode.eventsList4(runtimeScene);} //Subevents end.
}
}

}


};gdjs.MenuCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.MenuCode.eventsList5(runtimeScene);} //End of subevents
}

}


};gdjs.MenuCode.eventsList7 = function(runtimeScene) {

};gdjs.MenuCode.eventsList8 = function(runtimeScene) {

{


const repeatCount4 = gdjs.evtTools.variable.getVariableChildCount(runtimeScene.getGame().getVariables().getFromIndex(7));
for (let repeatIndex4 = 0;repeatIndex4 < repeatCount4;++repeatIndex4) {

let isConditionTrue_0 = false;
if (true)
{
{runtimeScene.getScene().getVariables().getFromIndex(1).add(runtimeScene.getGame().getVariables().getFromIndex(7).getChild(runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber()).getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("ToplamYazisi"), gdjs.MenuCode.GDToplamYazisiObjects2);
{for(var i = 0, len = gdjs.MenuCode.GDToplamYazisiObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDToplamYazisiObjects2[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber()) + " / " + gdjs.evtTools.common.toString(3 * gdjs.evtTools.variable.getVariableChildCount(runtimeScene.getGame().getVariables().getFromIndex(7))));
}
}
}

}


};gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDBolumKartiObjects2Objects = Hashtable.newFrom({"BolumKarti": gdjs.MenuCode.GDBolumKartiObjects2});
gdjs.MenuCode.eventsList9 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
/* Reuse gdjs.MenuCode.GDBolumKartiObjects2 */
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(((gdjs.MenuCode.GDBolumKartiObjects2.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.MenuCode.GDBolumKartiObjects2[0].getVariables()).getFromIndex(0).getAsNumber());
}
{gdjs.evtTools.sound.playSound(runtimeScene, "tik.wav", false, 80, 1);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Oyun", false);
}
}

}


};gdjs.MenuCode.eventsList10 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(0);
}

{ //Subevents
gdjs.MenuCode.eventsList8(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BolumKarti"), gdjs.MenuCode.GDBolumKartiObjects2);
{for(var i = 0, len = gdjs.MenuCode.GDBolumKartiObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDBolumKartiObjects2[i].getBehavior("Animation").setAnimationName("acik");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BolumKarti"), gdjs.MenuCode.GDBolumKartiObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDBolumKartiObjects2.length;i<l;++i) {
    if ( gdjs.MenuCode.GDBolumKartiObjects2[i].getVariableNumber(gdjs.MenuCode.GDBolumKartiObjects2[i].getVariables().getFromIndex(0)) > runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDBolumKartiObjects2[k] = gdjs.MenuCode.GDBolumKartiObjects2[i];
        ++k;
    }
}
gdjs.MenuCode.GDBolumKartiObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.MenuCode.GDBolumKartiObjects2 */
{for(var i = 0, len = gdjs.MenuCode.GDBolumKartiObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDBolumKartiObjects2[i].getBehavior("Animation").setAnimationName("kilitli");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BolumKarti"), gdjs.MenuCode.GDBolumKartiObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDBolumKartiObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDBolumKartiObjects2.length;i<l;++i) {
    if ( gdjs.MenuCode.GDBolumKartiObjects2[i].getVariableNumber(gdjs.MenuCode.GDBolumKartiObjects2[i].getVariables().getFromIndex(0)) <= runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDBolumKartiObjects2[k] = gdjs.MenuCode.GDBolumKartiObjects2[i];
        ++k;
    }
}
gdjs.MenuCode.GDBolumKartiObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.MenuCode.GDBolumKartiObjects2 */
{for(var i = 0, len = gdjs.MenuCode.GDBolumKartiObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDBolumKartiObjects2[i].getBehavior("Animation").setAnimationName("secili");
}
}

{ //Subevents
gdjs.MenuCode.eventsList9(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(Math.min(runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber(), gdjs.evtTools.variable.getVariableChildCount(runtimeScene.getGame().getVariables().getFromIndex(4))));
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Oyun", false);
}
}

}


};gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDIkonSesObjects2Objects = Hashtable.newFrom({"IkonSes": gdjs.MenuCode.GDIkonSesObjects2});
gdjs.MenuCode.eventsList11 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
{gdjs.evtTools.storage.writeNumberInJSONFile("ParkUstasi", "SesKapali", 0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
{gdjs.evtTools.storage.writeNumberInJSONFile("ParkUstasi", "SesKapali", 1);
}
}

}


};gdjs.MenuCode.eventsList12 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("IkonSes"), gdjs.MenuCode.GDIkonSesObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDIkonSesObjects2Objects, runtimeScene, true, false);
}
if (isConditionTrue_0) {
{gdjs.evtTools.variable.toggleVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(2));
}
{gdjs.evtTools.sound.playSound(runtimeScene, "tik.wav", false, 80, 1);
}

{ //Subevents
gdjs.MenuCode.eventsList11(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IkonSes"), gdjs.MenuCode.GDIkonSesObjects2);
{gdjs.evtTools.sound.setGlobalVolume(runtimeScene, 100);
}
{for(var i = 0, len = gdjs.MenuCode.GDIkonSesObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDIkonSesObjects2[i].getBehavior("Animation").setAnimationName("acik");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IkonSes"), gdjs.MenuCode.GDIkonSesObjects1);
{gdjs.evtTools.sound.setGlobalVolume(runtimeScene, 0);
}
{for(var i = 0, len = gdjs.MenuCode.GDIkonSesObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDIkonSesObjects1[i].getBehavior("Animation").setAnimationName("kapali");
}
}
}

}


};gdjs.MenuCode.eventsList13 = function(runtimeScene) {

{


gdjs.MenuCode.eventsList3(runtimeScene);
}


{


gdjs.MenuCode.eventsList6(runtimeScene);
}


{


gdjs.MenuCode.eventsList10(runtimeScene);
}


{


gdjs.MenuCode.eventsList12(runtimeScene);
}


};

gdjs.MenuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.MenuCode.GDTabelaObjects1.length = 0;
gdjs.MenuCode.GDTabelaObjects2.length = 0;
gdjs.MenuCode.GDTabelaObjects3.length = 0;
gdjs.MenuCode.GDTabelaObjects4.length = 0;
gdjs.MenuCode.GDBolumKartiObjects1.length = 0;
gdjs.MenuCode.GDBolumKartiObjects2.length = 0;
gdjs.MenuCode.GDBolumKartiObjects3.length = 0;
gdjs.MenuCode.GDBolumKartiObjects4.length = 0;
gdjs.MenuCode.GDToplamYildizObjects1.length = 0;
gdjs.MenuCode.GDToplamYildizObjects2.length = 0;
gdjs.MenuCode.GDToplamYildizObjects3.length = 0;
gdjs.MenuCode.GDToplamYildizObjects4.length = 0;
gdjs.MenuCode.GDToplamYazisiObjects1.length = 0;
gdjs.MenuCode.GDToplamYazisiObjects2.length = 0;
gdjs.MenuCode.GDToplamYazisiObjects3.length = 0;
gdjs.MenuCode.GDToplamYazisiObjects4.length = 0;
gdjs.MenuCode.GDKartNoObjects1.length = 0;
gdjs.MenuCode.GDKartNoObjects2.length = 0;
gdjs.MenuCode.GDKartNoObjects3.length = 0;
gdjs.MenuCode.GDKartNoObjects4.length = 0;
gdjs.MenuCode.GDKartYildiziObjects1.length = 0;
gdjs.MenuCode.GDKartYildiziObjects2.length = 0;
gdjs.MenuCode.GDKartYildiziObjects3.length = 0;
gdjs.MenuCode.GDKartYildiziObjects4.length = 0;
gdjs.MenuCode.GDAsfaltObjects1.length = 0;
gdjs.MenuCode.GDAsfaltObjects2.length = 0;
gdjs.MenuCode.GDAsfaltObjects3.length = 0;
gdjs.MenuCode.GDAsfaltObjects4.length = 0;
gdjs.MenuCode.GDAdaObjects1.length = 0;
gdjs.MenuCode.GDAdaObjects2.length = 0;
gdjs.MenuCode.GDAdaObjects3.length = 0;
gdjs.MenuCode.GDAdaObjects4.length = 0;
gdjs.MenuCode.GDAgacObjects1.length = 0;
gdjs.MenuCode.GDAgacObjects2.length = 0;
gdjs.MenuCode.GDAgacObjects3.length = 0;
gdjs.MenuCode.GDAgacObjects4.length = 0;
gdjs.MenuCode.GDArabaObjects1.length = 0;
gdjs.MenuCode.GDArabaObjects2.length = 0;
gdjs.MenuCode.GDArabaObjects3.length = 0;
gdjs.MenuCode.GDArabaObjects4.length = 0;
gdjs.MenuCode.GDIkonSesObjects1.length = 0;
gdjs.MenuCode.GDIkonSesObjects2.length = 0;
gdjs.MenuCode.GDIkonSesObjects3.length = 0;
gdjs.MenuCode.GDIkonSesObjects4.length = 0;
gdjs.MenuCode.GDYolOkuObjects1.length = 0;
gdjs.MenuCode.GDYolOkuObjects2.length = 0;
gdjs.MenuCode.GDYolOkuObjects3.length = 0;
gdjs.MenuCode.GDYolOkuObjects4.length = 0;

gdjs.MenuCode.eventsList13(runtimeScene);
gdjs.MenuCode.GDTabelaObjects1.length = 0;
gdjs.MenuCode.GDTabelaObjects2.length = 0;
gdjs.MenuCode.GDTabelaObjects3.length = 0;
gdjs.MenuCode.GDTabelaObjects4.length = 0;
gdjs.MenuCode.GDBolumKartiObjects1.length = 0;
gdjs.MenuCode.GDBolumKartiObjects2.length = 0;
gdjs.MenuCode.GDBolumKartiObjects3.length = 0;
gdjs.MenuCode.GDBolumKartiObjects4.length = 0;
gdjs.MenuCode.GDToplamYildizObjects1.length = 0;
gdjs.MenuCode.GDToplamYildizObjects2.length = 0;
gdjs.MenuCode.GDToplamYildizObjects3.length = 0;
gdjs.MenuCode.GDToplamYildizObjects4.length = 0;
gdjs.MenuCode.GDToplamYazisiObjects1.length = 0;
gdjs.MenuCode.GDToplamYazisiObjects2.length = 0;
gdjs.MenuCode.GDToplamYazisiObjects3.length = 0;
gdjs.MenuCode.GDToplamYazisiObjects4.length = 0;
gdjs.MenuCode.GDKartNoObjects1.length = 0;
gdjs.MenuCode.GDKartNoObjects2.length = 0;
gdjs.MenuCode.GDKartNoObjects3.length = 0;
gdjs.MenuCode.GDKartNoObjects4.length = 0;
gdjs.MenuCode.GDKartYildiziObjects1.length = 0;
gdjs.MenuCode.GDKartYildiziObjects2.length = 0;
gdjs.MenuCode.GDKartYildiziObjects3.length = 0;
gdjs.MenuCode.GDKartYildiziObjects4.length = 0;
gdjs.MenuCode.GDAsfaltObjects1.length = 0;
gdjs.MenuCode.GDAsfaltObjects2.length = 0;
gdjs.MenuCode.GDAsfaltObjects3.length = 0;
gdjs.MenuCode.GDAsfaltObjects4.length = 0;
gdjs.MenuCode.GDAdaObjects1.length = 0;
gdjs.MenuCode.GDAdaObjects2.length = 0;
gdjs.MenuCode.GDAdaObjects3.length = 0;
gdjs.MenuCode.GDAdaObjects4.length = 0;
gdjs.MenuCode.GDAgacObjects1.length = 0;
gdjs.MenuCode.GDAgacObjects2.length = 0;
gdjs.MenuCode.GDAgacObjects3.length = 0;
gdjs.MenuCode.GDAgacObjects4.length = 0;
gdjs.MenuCode.GDArabaObjects1.length = 0;
gdjs.MenuCode.GDArabaObjects2.length = 0;
gdjs.MenuCode.GDArabaObjects3.length = 0;
gdjs.MenuCode.GDArabaObjects4.length = 0;
gdjs.MenuCode.GDIkonSesObjects1.length = 0;
gdjs.MenuCode.GDIkonSesObjects2.length = 0;
gdjs.MenuCode.GDIkonSesObjects3.length = 0;
gdjs.MenuCode.GDIkonSesObjects4.length = 0;
gdjs.MenuCode.GDYolOkuObjects1.length = 0;
gdjs.MenuCode.GDYolOkuObjects2.length = 0;
gdjs.MenuCode.GDYolOkuObjects3.length = 0;
gdjs.MenuCode.GDYolOkuObjects4.length = 0;


return;

}

gdjs['MenuCode'] = gdjs.MenuCode;
