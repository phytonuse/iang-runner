gdjs.Game_32SceneCode = {};
gdjs.Game_32SceneCode.localVariables = [];
gdjs.Game_32SceneCode.idToCallbackMap = new Map();
gdjs.Game_32SceneCode.GDShootButtonObjects1_1final = [];

gdjs.Game_32SceneCode.GDPlayerObjects1= [];
gdjs.Game_32SceneCode.GDPlayerObjects2= [];
gdjs.Game_32SceneCode.GDPlayerObjects3= [];
gdjs.Game_32SceneCode.GDBackgroundObjects1= [];
gdjs.Game_32SceneCode.GDBackgroundObjects2= [];
gdjs.Game_32SceneCode.GDBackgroundObjects3= [];
gdjs.Game_32SceneCode.GDJumpButtonObjects1= [];
gdjs.Game_32SceneCode.GDJumpButtonObjects2= [];
gdjs.Game_32SceneCode.GDJumpButtonObjects3= [];
gdjs.Game_32SceneCode.GDMovementJoystickObjects1= [];
gdjs.Game_32SceneCode.GDMovementJoystickObjects2= [];
gdjs.Game_32SceneCode.GDMovementJoystickObjects3= [];
gdjs.Game_32SceneCode.GDPlatform_9595GroundObjects1= [];
gdjs.Game_32SceneCode.GDPlatform_9595GroundObjects2= [];
gdjs.Game_32SceneCode.GDPlatform_9595GroundObjects3= [];
gdjs.Game_32SceneCode.GDShootButtonObjects1= [];
gdjs.Game_32SceneCode.GDShootButtonObjects2= [];
gdjs.Game_32SceneCode.GDShootButtonObjects3= [];
gdjs.Game_32SceneCode.GDTargetObjects1= [];
gdjs.Game_32SceneCode.GDTargetObjects2= [];
gdjs.Game_32SceneCode.GDTargetObjects3= [];
gdjs.Game_32SceneCode.GDBulletObjects1= [];
gdjs.Game_32SceneCode.GDBulletObjects2= [];
gdjs.Game_32SceneCode.GDBulletObjects3= [];
gdjs.Game_32SceneCode.GDScoreTextObjects1= [];
gdjs.Game_32SceneCode.GDScoreTextObjects2= [];
gdjs.Game_32SceneCode.GDScoreTextObjects3= [];
gdjs.Game_32SceneCode.GDBestTextObjects1= [];
gdjs.Game_32SceneCode.GDBestTextObjects2= [];
gdjs.Game_32SceneCode.GDBestTextObjects3= [];
gdjs.Game_32SceneCode.GDGameOverTextObjects1= [];
gdjs.Game_32SceneCode.GDGameOverTextObjects2= [];
gdjs.Game_32SceneCode.GDGameOverTextObjects3= [];


gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDBulletObjects2Objects = Hashtable.newFrom({"Bullet": gdjs.Game_32SceneCode.GDBulletObjects2});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDBulletObjects2Objects = Hashtable.newFrom({"Bullet": gdjs.Game_32SceneCode.GDBulletObjects2});
gdjs.Game_32SceneCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDPlayerObjects2[i].getBehavior("Flippable").isFlippedX() ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDPlayerObjects2[k] = gdjs.Game_32SceneCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDPlayerObjects2 */
gdjs.Game_32SceneCode.GDBulletObjects2.length = 0;

{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects2[i].getBehavior("FireBullet").Fire((gdjs.Game_32SceneCode.GDPlayerObjects2[i].getCenterXInScene()), (gdjs.Game_32SceneCode.GDPlayerObjects2[i].getCenterYInScene()), gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDBulletObjects2Objects, 180, 600, null);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDBulletObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDBulletObjects2[i].getBehavior("ShakeObject_PositionAngleScale").ShakeObject_PositionAngleScale(0.05, 0, 0, 0, 75, 0.15, false, null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDPlayerObjects2.length;i<l;++i) {
    if ( !(gdjs.Game_32SceneCode.GDPlayerObjects2[i].getBehavior("Flippable").isFlippedX()) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDPlayerObjects2[k] = gdjs.Game_32SceneCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDPlayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDPlayerObjects2 */
gdjs.Game_32SceneCode.GDBulletObjects2.length = 0;

{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects2[i].getBehavior("FireBullet").Fire((gdjs.Game_32SceneCode.GDPlayerObjects2[i].getCenterXInScene()), (gdjs.Game_32SceneCode.GDPlayerObjects2[i].getCenterYInScene()), gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDBulletObjects2Objects, 0, 600, null);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDBulletObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDBulletObjects2[i].getBehavior("ShakeObject_PositionAngleScale").ShakeObject_PositionAngleScale(0.05, 0, 0, 0, 75, 0.15, false, null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDPlayerObjects1[i].getBehavior("FireBullet").HasJustFired(null) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDPlayerObjects1[k] = gdjs.Game_32SceneCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/starting_bulletfire.wav", false, 30, gdjs.randomWithStep(0.9, 1.2, 0.05));
}
}

}


};gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDBulletObjects1Objects = Hashtable.newFrom({"Bullet": gdjs.Game_32SceneCode.GDBulletObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDTargetObjects1Objects = Hashtable.newFrom({"Target": gdjs.Game_32SceneCode.GDTargetObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDTargetObjects1Objects = Hashtable.newFrom({"Target": gdjs.Game_32SceneCode.GDTargetObjects1});
gdjs.Game_32SceneCode.userFunc0x127fc20 = function GDJSInlineCode(runtimeScene) {
if (runtimeScene.getTimeManager().isFirstFrame()) {
  const saved = Number(localStorage.getItem("iangRunnerBest") || 0);
  if (saved > 0) runtimeScene.getVariables().get("Best").setNumber(saved);
  const overs0 = runtimeScene.getObjects("GameOverText");
  if (overs0.length > 0) overs0[0].setOpacity(0);
}
const layer = runtimeScene.getLayer("");
const camX = layer.getCameraX();
const camY = layer.getCameraY();
const scores = runtimeScene.getObjects("ScoreText");
if (scores.length > 0) { scores[0].setX(camX - 620); scores[0].setY(camY - 340); }
const bests = runtimeScene.getObjects("BestText");
if (bests.length > 0) { bests[0].setX(camX - 620); bests[0].setY(camY - 300); }
const overs = runtimeScene.getObjects("GameOverText");
if (overs.length > 0) { overs[0].setX(camX - 260); overs[0].setY(camY - 40); }
};
gdjs.Game_32SceneCode.userFunc0x127fcf8 = function GDJSInlineCode(runtimeScene) {
const vars = runtimeScene.getVariables();
if (vars.get("GameOver").getAsNumber() === 1) {
  if (vars.get("Saved").getAsNumber() === 0) {
    vars.get("Saved").setNumber(1);
    const overs = runtimeScene.getObjects("GameOverText");
    if (overs.length > 0) overs[0].setOpacity(255);
    const score = Math.floor(vars.get("Score").getAsNumber());
    if (score > vars.get("Best").getAsNumber()) {
      vars.get("Best").setNumber(score);
      try { localStorage.setItem("iangRunnerBest", String(score)); } catch (e) {}
      const bests = runtimeScene.getObjects("BestText");
      if (bests.length > 0) bests[0].setString("BEST " + score);
    }
  }
  vars.get("DeadFrames").setNumber(vars.get("DeadFrames").getAsNumber() + 1);
  const input = runtimeScene.getGame().getInputManager();
  if (vars.get("DeadFrames").getAsNumber() > 5 && (input.wasKeyJustPressed(32) || input.isMouseButtonPressed(0))) {
    runtimeScene.requestChange(gdjs.SceneChangeRequest.REPLACE_SCENE, "Game Scene");
  }
  return;
}
const players = runtimeScene.getObjects("Player");
if (players.length === 0) return;
if (players[0].getY() > 900) {
  vars.get("GameOver").setNumber(1);
  players[0].activateBehavior("PlatformerObject", false);
  const overs = runtimeScene.getObjects("GameOverText");
  if (overs.length > 0) overs[0].setOpacity(255);
}
};
gdjs.Game_32SceneCode.eventsList1 = function(runtimeScene) {

{

gdjs.Game_32SceneCode.GDShootButtonObjects1.length = 0;


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.Game_32SceneCode.GDShootButtonObjects1_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("ShootButton"), gdjs.Game_32SceneCode.GDShootButtonObjects2);
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDShootButtonObjects2.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDShootButtonObjects2[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_1 = true;
        gdjs.Game_32SceneCode.GDShootButtonObjects2[k] = gdjs.Game_32SceneCode.GDShootButtonObjects2[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDShootButtonObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Game_32SceneCode.GDShootButtonObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Game_32SceneCode.GDShootButtonObjects1_1final.indexOf(gdjs.Game_32SceneCode.GDShootButtonObjects2[j]) === -1 )
            gdjs.Game_32SceneCode.GDShootButtonObjects1_1final.push(gdjs.Game_32SceneCode.GDShootButtonObjects2[j]);
    }
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "LControl");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "x");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
gdjs.copyArray(gdjs.Game_32SceneCode.GDShootButtonObjects1_1final, gdjs.Game_32SceneCode.GDShootButtonObjects1);
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Game_32SceneCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.Game_32SceneCode.GDBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("Target"), gdjs.Game_32SceneCode.GDTargetObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDBulletObjects1Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDTargetObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDBulletObjects1 */
/* Reuse gdjs.Game_32SceneCode.GDTargetObjects1 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDBulletObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDBulletObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDTargetObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDTargetObjects1[i].getBehavior("ShakeObject_PositionAngle").ShakeObject_PositionAngle(0, gdjs.randomWithStep(-10, 10, 20), 0, gdjs.randomWithStep(-10, 10, 20), 0.05, true, null);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDTargetObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDTargetObjects1[i].getBehavior("Tween").addObjectScaleTween3("DestroyTween", 1.1, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInQuad", ""), 0.05, false, true);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDTargetObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDTargetObjects1[i].getBehavior("Tween").addObjectOpacityTween2("DestroyOpacity", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.1, true);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/Collision.wav", false, 50, gdjs.randomWithStep(0.9, 1.1, 0.01));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)) == 0;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BestText"), gdjs.Game_32SceneCode.GDBestTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("ScoreText"), gdjs.Game_32SceneCode.GDScoreTextObjects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(Math.floor(((( gdjs.Game_32SceneCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDPlayerObjects1[0].getPointX("")) - 128) / 10));
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDScoreTextObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDScoreTextObjects1[i].setString("SCORE " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0))));
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDBestTextObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDBestTextObjects1[i].setString("BEST " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1))));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)) == 0;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) < 1000;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").setMaxSpeed(400 + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) / 4);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)) == 0;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) >= 1000;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").setMaxSpeed(650);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Target"), gdjs.Game_32SceneCode.GDTargetObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)) == 0;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDTargetObjects1Objects, false, runtimeScene, false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDPlayerObjects1 */
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(1);
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].activateBehavior("PlatformerObject", false);
}
}
{/* Mismatched object type - skipped. */}
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/Collision.wav", false, 50, gdjs.randomWithStep(0.9, 1.1, 0.01));
}
}

}


{


gdjs.Game_32SceneCode.userFunc0x127fc20(runtimeScene);

}


{


gdjs.Game_32SceneCode.userFunc0x127fcf8(runtimeScene);

}


};

gdjs.Game_32SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Game_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Game_32SceneCode.GDBackgroundObjects1.length = 0;
gdjs.Game_32SceneCode.GDBackgroundObjects2.length = 0;
gdjs.Game_32SceneCode.GDBackgroundObjects3.length = 0;
gdjs.Game_32SceneCode.GDJumpButtonObjects1.length = 0;
gdjs.Game_32SceneCode.GDJumpButtonObjects2.length = 0;
gdjs.Game_32SceneCode.GDJumpButtonObjects3.length = 0;
gdjs.Game_32SceneCode.GDMovementJoystickObjects1.length = 0;
gdjs.Game_32SceneCode.GDMovementJoystickObjects2.length = 0;
gdjs.Game_32SceneCode.GDMovementJoystickObjects3.length = 0;
gdjs.Game_32SceneCode.GDPlatform_9595GroundObjects1.length = 0;
gdjs.Game_32SceneCode.GDPlatform_9595GroundObjects2.length = 0;
gdjs.Game_32SceneCode.GDPlatform_9595GroundObjects3.length = 0;
gdjs.Game_32SceneCode.GDShootButtonObjects1.length = 0;
gdjs.Game_32SceneCode.GDShootButtonObjects2.length = 0;
gdjs.Game_32SceneCode.GDShootButtonObjects3.length = 0;
gdjs.Game_32SceneCode.GDTargetObjects1.length = 0;
gdjs.Game_32SceneCode.GDTargetObjects2.length = 0;
gdjs.Game_32SceneCode.GDTargetObjects3.length = 0;
gdjs.Game_32SceneCode.GDBulletObjects1.length = 0;
gdjs.Game_32SceneCode.GDBulletObjects2.length = 0;
gdjs.Game_32SceneCode.GDBulletObjects3.length = 0;
gdjs.Game_32SceneCode.GDScoreTextObjects1.length = 0;
gdjs.Game_32SceneCode.GDScoreTextObjects2.length = 0;
gdjs.Game_32SceneCode.GDScoreTextObjects3.length = 0;
gdjs.Game_32SceneCode.GDBestTextObjects1.length = 0;
gdjs.Game_32SceneCode.GDBestTextObjects2.length = 0;
gdjs.Game_32SceneCode.GDBestTextObjects3.length = 0;
gdjs.Game_32SceneCode.GDGameOverTextObjects1.length = 0;
gdjs.Game_32SceneCode.GDGameOverTextObjects2.length = 0;
gdjs.Game_32SceneCode.GDGameOverTextObjects3.length = 0;

gdjs.Game_32SceneCode.eventsList1(runtimeScene);
gdjs.Game_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Game_32SceneCode.GDBackgroundObjects1.length = 0;
gdjs.Game_32SceneCode.GDBackgroundObjects2.length = 0;
gdjs.Game_32SceneCode.GDBackgroundObjects3.length = 0;
gdjs.Game_32SceneCode.GDJumpButtonObjects1.length = 0;
gdjs.Game_32SceneCode.GDJumpButtonObjects2.length = 0;
gdjs.Game_32SceneCode.GDJumpButtonObjects3.length = 0;
gdjs.Game_32SceneCode.GDMovementJoystickObjects1.length = 0;
gdjs.Game_32SceneCode.GDMovementJoystickObjects2.length = 0;
gdjs.Game_32SceneCode.GDMovementJoystickObjects3.length = 0;
gdjs.Game_32SceneCode.GDPlatform_9595GroundObjects1.length = 0;
gdjs.Game_32SceneCode.GDPlatform_9595GroundObjects2.length = 0;
gdjs.Game_32SceneCode.GDPlatform_9595GroundObjects3.length = 0;
gdjs.Game_32SceneCode.GDShootButtonObjects1.length = 0;
gdjs.Game_32SceneCode.GDShootButtonObjects2.length = 0;
gdjs.Game_32SceneCode.GDShootButtonObjects3.length = 0;
gdjs.Game_32SceneCode.GDTargetObjects1.length = 0;
gdjs.Game_32SceneCode.GDTargetObjects2.length = 0;
gdjs.Game_32SceneCode.GDTargetObjects3.length = 0;
gdjs.Game_32SceneCode.GDBulletObjects1.length = 0;
gdjs.Game_32SceneCode.GDBulletObjects2.length = 0;
gdjs.Game_32SceneCode.GDBulletObjects3.length = 0;
gdjs.Game_32SceneCode.GDScoreTextObjects1.length = 0;
gdjs.Game_32SceneCode.GDScoreTextObjects2.length = 0;
gdjs.Game_32SceneCode.GDScoreTextObjects3.length = 0;
gdjs.Game_32SceneCode.GDBestTextObjects1.length = 0;
gdjs.Game_32SceneCode.GDBestTextObjects2.length = 0;
gdjs.Game_32SceneCode.GDBestTextObjects3.length = 0;
gdjs.Game_32SceneCode.GDGameOverTextObjects1.length = 0;
gdjs.Game_32SceneCode.GDGameOverTextObjects2.length = 0;
gdjs.Game_32SceneCode.GDGameOverTextObjects3.length = 0;


return;

}

gdjs['Game_32SceneCode'] = gdjs.Game_32SceneCode;
