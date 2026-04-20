class Monster extends Phaser.Scene {
    constructor() {
        super("monsterScene");
        this.my = {sprite: {}};  // Create an object to hold sprite bindings

        //Create constants for the monster location
        this.bodyX = 300;
        this.bodyY = 350;        
    }

    // Use preload to load art and sound assets before the scene starts running.
    preload() {
        // Assets from Kenny Assets pack "Monster Builder Pack"
        // https://kenney.nl/assets/monster-builder-pack
        this.load.setPath("./assets/kenney_monster-builder-pack/PNG/Default/");
        //body
        this.load.image("body", "body_greenD.png");
        //arm
        this.load.image("greenArm", "arm_greenE.png");
        this.load.image("whiteArm", "arm_whiteE.png");
        //leg
        this.load.image("greenLeg", "leg_greenE.png");
        this.load.image("whiteLeg", "leg_whiteC.png");
        //eye
        this.load.image("eye", "eye_human.png");
        //mouth
        this.load.image("mouthHappy", "mouth_closed_happy.png");
        this.load.image("mouthFangs", "mouth_closed_fangs.png");
        this.load.image("horn", "detail_white_horn_large.png");

        // Load sprite atlas
        this.load.atlasXML("monsterParts", "spritesheet_default.png", "spritesheet_default.xml");
        
        // update instruction text
        document.getElementById('description').innerHTML = '<h2>Monster.js<br>S - smile // F - show fangs<br>A - move left // D - move right</h2>'
    }

    create() {
        let my = this.my;   // create an alias to this.my for readability

        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "body");
        my.sprite.greenArm = this.add.sprite(this.bodyX + 100, this.bodyY + 70,"greenArm");
        my.sprite.whiteArm = this.add.sprite(this.bodyX - 100, this.bodyY + 70,"whiteArm");
        my.sprite.whiteArm.flipX = true;

        my.sprite.greenLeg = this.add.sprite(this.bodyX - 80, this.bodyY + 130,"greenLeg");
        my.sprite.greenLeg.flipX = true;
        my.sprite.whiteLeg = this.add.sprite(this.bodyX + 80, this.bodyY + 130,"whiteLeg");

        my.sprite.eye1 = this.add.sprite(this.bodyX - 40, this.bodyY,"eye");
        my.sprite.eye2 = this.add.sprite(this.bodyX + 40, this.bodyY,"eye");

        my.sprite.mouthHappy = this.add.sprite(this.bodyX, this.bodyY + 50,"mouthHappy");
        my.sprite.mouthFangs = this.add.sprite(this.bodyX, this.bodyY + 50,"mouthFangs");
        my.sprite.mouthFangs.visible = false;
        my.sprite.horn = this.add.sprite(this.bodyX + 60, this.bodyY - 70,"horn");
        // Create the main body sprite
        //
        // this.add.sprite(x,y, "{atlas key name}", "{name of sprite within atlas}")
        //
        // look in spritesheet_default.xml for the individual sprite names
        // You can also download the asset pack and look in the PNG/default folder.

        let sKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        sKey.on('down', (key, event) => {
            my.sprite.mouthFangs.visible = false;
            my.sprite.mouthHappy.visible = true;
        });
        let fKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F);
        fKey.on('down', (key, event) => {
            my.sprite.mouthFangs.visible = true;
            my.sprite.mouthHappy.visible = false;
        });
        this.aKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.dKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
    }

    update() {
        let my = this.my;    // create an alias to this.my for readability

        if(this.aKey.isDown){
            for(let object in my.sprite){
                my.sprite[object].x -= 1;
            }
        }
        if(this.dKey.isDown){
            for(let object in my.sprite){
                my.sprite[object].x += 1;
            }
        }
       
    }

}