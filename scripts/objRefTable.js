const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Button,
		C3.Plugins.Text,
		C3.Plugins.Touch,
		C3.Plugins.Sprite,
		C3.Plugins.System.Cnds.OnLayoutStart,
		C3.Plugins.Touch.Cnds.OnTouchObject,
		C3.Plugins.Touch.Cnds.HasNthTouch,
		C3.Plugins.Text.Acts.SetText,
		C3.JavaScriptInEvents.EventSheet1_Event2_Act2,
		C3.JavaScriptInEvents.EventSheet1_Event3_Act2
	];
};
self.C3_JsPropNameTable = [
	{Button1: 0},
	{Button2: 0},
	{Button3: 0},
	{Button4: 0},
	{Button5: 0},
	{Button6: 0},
	{Label: 0},
	{Touch: 0},
	{Player: 0},
	{Enemy: 0}
];

self.InstanceType = {
	Button1: class extends self.IButtonInstance {},
	Button2: class extends self.IButtonInstance {},
	Button3: class extends self.IButtonInstance {},
	Button4: class extends self.IButtonInstance {},
	Button5: class extends self.IButtonInstance {},
	Button6: class extends self.IButtonInstance {},
	Label: class extends self.ITextInstance {},
	Touch: class extends self.IInstance {},
	Player: class extends self.ISpriteInstance {},
	Enemy: class extends self.ISpriteInstance {}
}