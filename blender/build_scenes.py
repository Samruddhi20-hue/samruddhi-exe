"""Run: blender -b -P blender/build_scenes.py  (from the project root).
Object names are v<from><to>_name: the web stage(s) in which each object is visible."""
import bpy, math, os
from mathutils import Vector
ROOT = os.getcwd()
C = dict(ivory='F5F2EC', taupe='D8D0C5', sage='78836D', leaf='909B6E', wood='B99873', soil='8A6A4F', clay='B58468', dark='4A4B45', white='FFFFFF', gold='D6B46A', blue='8FA6AE', screen='E4E8DC')
def mat(k):
    m = bpy.data.materials.get(k)
    if m: return m
    m = bpy.data.materials.new(k); m.use_nodes = True
    lin = [(int(C[k][i:i+2], 16)/255)**2.2 for i in (0, 2, 4)]
    b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*lin, 1); b.inputs['Roughness'].default_value = .85
    return m
def done(name, color, v):
    o = bpy.context.object; o.name = f'v{v[0]}{v[1]}_{name}'; o.data.materials.append(mat(color)); return o
def box(name, x, y, z, w, d, h, color, v=(0,9), bevel=.03):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z+h/2)); o = bpy.context.object
    o.scale = (w, d, h); bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    m = o.modifiers.new('b', 'BEVEL'); m.width = min(bevel, min(w, d, h)/3)
    return done(name, color, v)
def cyl(name, x, y, z, r, h, color, v=(0,9), n=8, top=None):
    bpy.ops.mesh.primitive_cone_add(vertices=n, radius1=r, radius2=r if top is None else top, depth=h, location=(x, y, z+h/2)); return done(name, color, v)
def ball(name, x, y, z, r, color, v=(0,9)):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=r, location=(x, y, z)); return done(name, color, v)
def text(name, s, x, y, z, size, color='dark', v=(0,9)):
    bpy.ops.object.text_add(location=(x, y, z), rotation=(math.pi/2, 0, 0)); o = bpy.context.object
    o.data.body = s; o.data.size = size; o.data.align_x = o.data.align_y = 'CENTER'
    bpy.ops.object.convert(target='MESH'); return done(name, color, v)

def krishi():
    for i, (c, z) in enumerate([('dark', -1.8), ('clay', -1.3), ('soil', -.7)]): box(f'layer{i}', 0, 0, z, 8, 6, .6 if i else .5, c)
    box('grass', 0, 0, -.1, 8, 6, .15, 'leaf')
    for f, (fx, fy, c) in enumerate([(-2.1, 1.3, 'gold'), (.6, 1.3, 'sage'), (-2.1, -1.3, 'sage')]):
        box(f'field{f}', fx, fy, .05, 2.3, 2.1, .08, 'soil')
        for i in range(4):
            for j in range(4):
                cyl(f'crop{f}{i}{j}', fx-.8+i*.53, fy-.7+j*.47, .13, .15, .4, c, top=0, n=6)
    for k, (x, y, w, d) in enumerate([(-.75, 2.45, 5.2, .09), (-.75, .15, 5.2, .09), (-3.35, 1.3, .09, 2.4), (1.85, 1.3, .09, 2.4)]): box(f'boundary{k}', x, y, .13, w, d, .1, 'white', (1,9))
    cyl('pin', .6, 1.3, .9, 0, .5, 'clay', (1,9), top=.22); ball('pinhead', .6, 1.3, 1.55, .24, 'clay', (1,9))
    box('samplepit', .7, -1.5, .05, 1.3, 1.3, .06, 'clay'); cyl('jar', .7, -1.5, .11, .28, .55, 'white', (2,9), n=12); cyl('sample', .7, -1.5, .66, .26, .12, 'soil', (2,9), n=12)
    for i, x in enumerate([-2.8, -1.4, 0, 1.4, 2.8]):
        cyl(f'root{i}', x, -3.04, -.75, .025, .7, 'ivory', (3,9))
        for s in (-1, 1): box(f'rootb{i}{s}', x+s*.14, -3.04, -.6, .3, .04, .04, 'ivory', (3,9))
    for i, (t, c) in enumerate([('N', 'sage'), ('P', 'gold'), ('K', 'clay')]):
        ball(f'nutrient{t}', -1.6+i*.8, -3.3, -.95, .28, c, (4,9)); text(f'label{t}', t, -1.6+i*.8, -3.62, -.78, .3, 'white', (4,9))
    cyl('mast', 3.2, 2, .05, .06, 1.8, 'dark'); box('station', 3.2, 2, 1.5, .5, .4, .4, 'white'); ball('sensor', 3.2, 2, 2, .14, 'clay', (5,9))
    for i, (x, r) in enumerate([(-.4, .45), (.1, .6), (.65, .4)]): ball(f'cloud{i}', x-1.5, 1.2, 3, r, 'white', (5,9))
    for i in range(12): box(f'rain{i}', -2.3+(i%6)*.32, 1+(i//6)*.4, 2.1-(i%3)*.2, .04, .04, .22, 'blue', (5,9))
    box('panel', 3, -1.4, .7, 1.9, .12, 1.7, 'white', (6,9)); cyl('panelleg', 3, -1.4, .05, .07, .65, 'dark', (6,9))
    text('report', 'Field report\nN  P  K\nRainfall\nCrop advice', 3, -1.48, 1.55, .25, v=(6,9))

def voice():
    box('floor', 0, 0, -.3, 8, 6, .3, 'taupe'); box('wall', 0, 3, 0, 8, .2, 4, 'ivory')
    box('desk', 0, .2, 1.3, 5.6, 2.6, .18, 'wood')
    for x in (-2.6, 2.6):
        for y in (-.9, 1.3): box(f'leg{x}{y}', x, y, 0, .16, .16, 1.3, 'dark')
    box('base', .4, -.1, 1.48, 2.6, 1.6, .1, 'taupe'); box('keys', .4, .1, 1.58, 2.2, .8, .02, 'dark'); box('lid', .4, .75, 1.55, 2.7, .1, 1.8, 'dark')
    box('screen', .4, .68, 1.65, 2.5, .02, 1.6, 'screen')
    text('idle', 'Listening...', .4, .65, 2.45, .25, v=(1,1)); text('cmd', '"Open YouTube"', .4, .65, 2.45, .27, v=(2,2))
    text('proc', 'Processing command', .4, .65, 2.45, .2, v=(3,3))
    box('appbar', .4, .65, 3.0, 2.3, .02, .18, 'dark', (4,9)); box('video', .4, .65, 2.0, 1.6, .02, .9, 'clay', (4,9)); text('play', 'YouTube', .4, .62, 2.45, .28, 'white', (4,9))
    cyl('micbase', -1.9, -.2, 1.48, .35, .08, 'dark', n=12); cyl('micstem', -1.9, -.2, 1.56, .05, .6, 'dark'); cyl('mic', -1.9, -.2, 2.1, .2, .55, 'sage', n=12)
    ball('miclight', -1.9, -.44, 2.35, .08, 'clay', (1,9))
    for i, h in enumerate([.25, .5, .8, .45, .6]): box(f'wave{i}', -1.5+i*.13, -.3, 2.35-h/2, .06, .06, h, 'sage', (1,3))
    for x in (2.0, 2.6): cyl(f'cup{x}', x, -.5, 1.48, .25, .2, 'dark', n=12)
    box('band', 2.3, -.5, 1.68, .75, .12, .08, 'sage')
    cyl('pot', -2.3, .9, 1.48, .22, .4, 'clay', top=.3); ball('plant', -2.3, .9, 2.15, .42, 'leaf')
    for i, t in enumerate(['Speech', 'ASR', 'Command', 'Action']):
        box(f'step{i}', -2.4+i*1.6, -2.3, 0, 1.35, .25, .6, 'white', (i+1,9)); text(f'steptext{i}', t, -2.4+i*1.6, -2.44, .3, .27, v=(i+1,9))

def ads():
    box('floor', 0, 0, -.3, 8, 6, .3, 'taupe'); box('wall', 0, 3, 0, 8, .2, 4.6, 'ivory')
    for i in range(1, 8): box(f'tile{i}', -4+i, 0, 0, .02, 6, .005, 'ivory')
    for x in (-3.5, 3.5): cyl(f'column{x}', x, 2.3, 0, .28, 4.4, 'white', n=12)
    box('frame', .8, 2.4, .5, 3.6, .25, 3.5, 'dark'); box('idlescreen', .8, 2.25, .65, 3.3, .04, 3.2, 'screen', (0,2))
    text('welcome', 'Welcome', .8, 2.2, 2.3, .5, v=(0,2))
    box('adscreen', .8, 2.25, .65, 3.3, .04, 3.2, 'clay', (3,9)); text('adtext', 'New season\nfashion', .8, 2.2, 3.3, .42, 'white', (3,9))
    cyl('dress', .8, 2.15, 1.0, .65, 1.3, 'ivory', (3,9), n=10, top=.22); box('bodice', .8, 2.15, 2.3, .45, .1, .45, 'ivory', (3,9))
    box('camera', .8, 2.3, 4.05, .5, .35, .25, 'dark'); cyl('lens', .8, 2.08, 4.1, .08, .1, 'blue', n=12)
    for x in (-.14, .14): cyl(f'person_leg{x}', -1.5+x, -.6, 0, .1, .8, 'dark')
    cyl('person_body', -1.5, -.6, .75, .32, .9, 'sage', top=.22); ball('person_head', -1.5, -.6, 1.95, .26, 'wood')
    for x in (-2.05, -.95):
        for z in (0, 2.3): box(f'detectv{x}{z}', x, -1, z, .05, .05, .45, 'clay', (1,9)); box(f'detecth{x}{z}', x+(.2 if x < -1.5 else -.2), -1, z+(0 if z == 0 else .4), .4, .05, .05, 'clay', (1,9))
    box('card', 2.3, -1.4, .4, 2.6, .12, 1.3, 'white', (2,9))
    text('estimate', 'Estimate only\nAge range: 21–25\nClass: female\nAd: fashion', 2.3, -1.49, 1.05, .22, v=(2,9))
    box('bench', -2.6, 1.4, .4, 1.6, .6, .15, 'wood'); box('benchleg', -2.6, 1.4, 0, 1.2, .4, .4, 'dark')

def finish(slug):
    sc = bpy.context.scene
    bpy.ops.export_scene.gltf(filepath=f'{ROOT}/public/assets/models/{slug}-scene.glb', export_apply=True)
    bpy.ops.object.camera_add(location=(10, -14, 11)); cam = bpy.context.object; sc.camera = cam
    cam.rotation_euler = (Vector((0, 0, .8))-cam.location).to_track_quat('-Z', 'Y').to_euler(); cam.data.type = 'ORTHO'; cam.data.ortho_scale = 12
    bpy.ops.object.light_add(type='SUN', rotation=(.7, .3, .3)); sun = bpy.context.object.data; sun.energy = 2.5; sun.angle = .3
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (.9, .87, .82, 1); bg.inputs[1].default_value = .55
    sc.view_settings.view_transform = 'Standard'
    bpy.ops.wm.save_as_mainfile(filepath=f'{ROOT}/blender/{slug}.blend')
    # fallback image shows the final stage
    for o in sc.objects:
        if o.type == 'MESH': o.hide_render = int(o.name[2]) < 4 if slug == 'ctrl-voice' else o.name.startswith(('v02', 'v11', 'v22', 'v33'))
    sc.render.engine = 'CYCLES'; sc.cycles.samples = 24; sc.render.film_transparent = True
    sc.render.resolution_x, sc.render.resolution_y = 1000, 800
    sc.render.filepath = f'{ROOT}/public/assets/images/scenes/{slug}.png'; bpy.ops.render.render(write_still=True)

for slug, fn in [('krishisetu', krishi), ('ctrl-voice', voice), ('ad-personalization', ads)]:
    bpy.ops.wm.read_factory_settings(use_empty=True); fn(); finish(slug)
