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
        this.load.setPath("./assets/");

        // Load sprite atlas
        this.load.atlasXML("monsterParts", "spritesheet_default.png", "spritesheet_default.xml");

        
        
        // update instruction text
        document.getElementById('description').innerHTML = '<h2>Monster.js<br>S - smile // F - show fangs<br>A - move left // D - move right</h2>'
    }

    create() {
        let my = this.my;   // create an alias to this.my for readability

        // Create the main body sprite
        //
        // this.add.sprite(x,y, "{atlas key name}", "{name of sprite within atlas}")
        //
        // look in spritesheet_default.xml for the individual sprite names
        // You can also download the asset pack and look in the PNG/default folder.
        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_greenD.png");
        
        my.sprite.rightArm = this.add.sprite(this.bodyX + 110, this.bodyY + 30, "monsterParts", "arm_whiteC.png" );

        my.sprite.leftArm = this.add.sprite(this.bodyX - 110, this.bodyY + 30, "monsterParts", "arm_redA.png");
        my.sprite.leftArm.flipX = true;

        my.sprite.rightLeg = this.add.sprite(this.bodyX + 100, this.bodyY + 115, "monsterParts", "leg_yellowB.png");

        my.sprite.leftLeg = this.add.sprite(this.bodyX - 100, this.bodyY + 115, "monsterParts", "leg_darkE.png");
        my.sprite.leftLeg.flipX = true;

        my.sprite.eye = this.add.sprite(this.bodyX, this.bodyY - 40, "monsterParts", "eye_angry_red.png");

        my.sprite.mouth = this.add.sprite(this.bodyX, this.bodyY + 30, "monsterParts", "mouthA.png");

        my.sprite.rightAntenna = this.add.sprite(this.bodyX + 40, this.bodyY - 110, "monsterParts", "detail_blue_antenna_large.png");
        
        my.sprite.leftAntenna = this.add.sprite(this.bodyX - 40, this.bodyY - 100, "monsterParts", "detail_green_antenna_small.png");
        my.sprite.leftAntenna.flipX = true;


        this.sKey = this.input.keyboard.addKey (Phaser.Input.Keyboard.KeyCodes.S);

        this.fKey = this.input.keyboard.addKey (Phaser.Input.Keyboard.KeyCodes.F);

        this.aKey = this.input.keyboard.addKey (Phaser.Input.Keyboard.KeyCodes.A);

        this.dKey = this.input.keyboard.addKey (Phaser.Input.Keyboard.KeyCodes.D);

        
    }

    update() {
        let my = this.my;    // create an alias to this.my for readability
        
        if (Phaser.Input.Keyboard.JustDown(this.fKey)){
            my.sprite.mouth.setTexture("monsterParts", "mouthJ.png");
        }

        if (Phaser.Input.Keyboard.JustDown(this.sKey)){
            my.sprite.mouth.setTexture("monsterParts", "mouthA.png");
        }

        if (this.aKey.isDown){
            //move monster to the left
            for (let sprite of Object.values(my.sprite)){
                sprite.x--
            }

        }

        if(this.dKey.isDown) {
            //move monster to the right
            for (let sprite of Object.values(my.sprite)){
                sprite.x++
            }
            
        }
       
    }

}