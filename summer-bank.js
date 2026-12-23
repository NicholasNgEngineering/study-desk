// Original revision questions for Summer Term. These are practice, not official UNSW exam questions.
const mc = (topic, prompt, options, answer, working) => ({topic,prompt,options,answer,working});
const calc = (topic, prompt, unit, answer, tolerance, working) => ({topic,prompt,unit,answer,tolerance,working});
const bank = {
 1: [
  mc('Soil phases','What forms the void volume of a partially saturated soil?', ['Solids and water','Air and water','Air only','Water only'],'B','Vv = Va + Vw. The solid phase is not included in the void volume.'),
  mc('Porosity','A sample has a porosity of 35%. What portion of its total volume consists of solids?', ['35%','100%','0%','65%'],'D','Porosity = Vv/V. Therefore Vs/V = 1 − 0.35 = 0.65.'),
  calc('Void ratio','A 500 cm³ soil sample contains 200 cm³ of voids. Calculate its void ratio.','',2/3,0.005,'Vs = 500 − 200 = 300 cm³. e = Vv/Vs = 200/300 = 0.667.'),
  mc('Compaction','A moist soil is compacted without adding or losing water or solids. Which quantity is unchanged?', ['Dry density','Porosity','Water content','Degree of saturation'],'C','Water content w = mw/ms. Both masses are unchanged. Total volume and void volume decrease.'),
  calc('Water content','The wet mass of a soil sample is 450 g and its oven-dry mass is 300 g. Find water content as a percentage.','%',50,0.05,'mw = 450 − 300 = 150 g; w = mw/ms × 100 = 150/300 × 100 = 50%.'),
  calc('Degree of saturation','A soil sample has 80 cm³ of voids, of which 48 cm³ are occupied by water. Find the degree of saturation.','%',60,0.05,'Sr = Vw/Vv × 100 = 48/80 × 100 = 60%.'),
  mc('Water content limits','Which of the following can exceed 100%?', ['Degree of saturation','Porosity','Water content','Volume fraction of solids'],'C','Water content compares water mass to dry soil mass. The water mass can exceed the solids mass. The other quantities are fractions of a volume.'),
  calc('Dry density','A moist specimen has a mass of 216 g, water content of 20%, and volume 100 cm³. Find its dry density.','g/cm³',1.8,0.005,'ms = 216/(1 + 0.20) = 180 g. ρd = ms/V = 1.80 g/cm³.'),
  calc('Porosity conversion','A soil has a void ratio of 0.8. Find its porosity as a percentage.','%',100*0.8/1.8,0.06,'n = e/(1+e) = 0.8/1.8 = 0.4444 = 44.44%.'),
  mc('Evaporation','Water evaporates from a soil at constant total volume and solid volume. Which quantity increases?', ['Air volume','Dry density','Void ratio','Water content'],'A','The evaporated water is replaced by air. The total void volume and mass of solids stay unchanged.')
 ],
 2: [
  mc('Grain-size distribution','Which grain size is conventionally used to separate sand and gravel in USCS?', ['0.075 mm','0.425 mm','4.75 mm','75 mm'],'C','The USCS No. 4 sieve (4.75 mm) separates sand and gravel.'),
  calc('Uniformity coefficient','A soil has D10 = 0.12 mm and D60 = 0.84 mm. Find Cu.','',7,0.01,'Cu = D60/D10 = 0.84/0.12 = 7.'),
  calc('Curvature coefficient','For a soil, D10 = 0.2 mm, D30 = 0.6 mm and D60 = 1.8 mm. Find Cc.','',1,0.01,'Cc = D30²/(D10 D60) = 0.36/0.36 = 1.'),
  mc('Grading','For a clean sand, Cu = 8 and Cc = 2. How is it classified under USCS?', ['SP','SW','GP','CL'],'B','Clean well-graded sand requires Cu ≥ 6 and 1 ≤ Cc ≤ 3. SW is well-graded sand.'),
  mc('Plasticity chart','A fine-grained inorganic soil has LL = 35% and PI = 20%. It lies above the A-line. What is the USCS group?', ['CH','ML','MH','CL'],'D','LL < 50 and above the A-line indicates low-plasticity clay (CL) for this PI.')
 ],
 3: [
  mc('Clay minerals','Which clay mineral generally has the greatest swelling potential?', ['Kaolinite','Montmorillonite','Quartz','Feldspar'],'B','Smectite/montmorillonite has expandable interlayers and tends to absorb more water.'),
  calc('Plasticity index','A soil has LL = 52% and PL = 28%. Calculate PI.','%',24,0.01,'PI = LL − PL = 24 percentage points.'),
  calc('Liquidity index','A soil has natural water content 30%, PL = 20% and LL = 45%. Calculate liquidity index.','',0.4,0.005,'IL = (w − PL)/(LL − PL) = 10/25 = 0.40.'),
  mc('Atterberg limits','The liquid limit separates which consistency states?', ['Solid and semi-solid','Semi-solid and plastic','Plastic and liquid','Saturated and unsaturated'],'C','The liquid limit is the water content at the boundary between plastic and liquid consistency.'),
  mc('Clay structure','Why does montmorillonite generally swell more than kaolinite?', ['More expandable interlayer space','Higher gravel content','No interaction with water','Its particles are always spherical'],'A','Its expandable layer structure permits water to enter the interlayer space.')
 ],
 4: [
  calc('Relative compaction','Field dry density is 1.71 g/cm³ and maximum laboratory dry density is 1.80 g/cm³. Find relative compaction.','%',95,0.05,'RC = ρd(field)/ρd(max) × 100 = 95%.'),
  mc('Moisture-density curve','At a fixed compactive effort, maximum dry density is normally achieved at:', ['Zero water content','Optimum water content','Liquid limit','Full saturation in every case'],'B','The compaction curve peaks at optimum water content; the zero-air-voids line is an ideal upper bound.'),
  calc('Relative density','For a sand, emax = 0.95, emin = 0.45 and e = 0.65. Find relative density.','%',60,0.05,'Dr = (emax − e)/(emax − emin) × 100 = 0.30/0.50 × 100 = 60%.'),
  mc('Compaction effect','If no solids or water are lost during compaction, which quantity decreases?', ['Mass of solids','Water content','Dry density','Void ratio'],'D','The void volume reduces at constant solids volume, so e decreases. Dry density increases.'),
  calc('Water addition','A dry soil mass of 1,200 kg is at water content 8%. How much water must be added to reach 13%, assuming no losses?','kg',60,0.05,'Δmw = (0.13 − 0.08)ms = 0.05 × 1200 = 60 kg.')
 ],
 5: [
  calc('Mohr circle centre','The principal stresses are 180 kPa and 60 kPa. Find the centre of the Mohr circle.','kPa',120,0.05,'Centre = (σ1 + σ3)/2 = 120 kPa.'),
  calc('Maximum shear stress','Principal stresses are 220 and 80 kPa. Find the maximum shear stress.','kPa',70,0.05,'Radius = (σ1 − σ3)/2 = 70 kPa.'),
  mc('Principal planes','What is the shear stress on a principal plane?', ['Maximum','Zero','Equal to mean normal stress','Always negative'],'B','Principal planes have zero shear stress.'),
  mc('Mohr circle angles','If an actual plane rotates through 25°, what is the magnitude of its rotation on the Mohr circle?', ['12.5°','25°','90°','50°'],'D','Mohr circle rotation has magnitude 2θ = 50°. Direction depends on the sign convention.'),
  calc('Principal stress','Normal stresses on perpendicular faces are 100 and 60 kPa, with shear stress magnitude 30 kPa. Find the major principal stress.','kPa',80+Math.sqrt(1300),0.05,'Centre = 80 kPa; R = √(20² + 30²) = 36.06 kPa. σ1 = 116.06 kPa.')
 ],
 6: [
  calc('Total stress','A homogeneous soil has total unit weight 18 kN/m³. Find total vertical stress at 4 m depth with no surcharge.','kPa',72,0.05,'σv = γz = 18 × 4 = 72 kPa.'),
  calc('Effective stress','At a point, total vertical stress is 140 kPa and pore pressure is 45 kPa. Find effective vertical stress.','kPa',95,0.05,'σ′v = σv − u = 140 − 45 = 95 kPa.'),
  calc('Pore pressure','A point is 3 m below a hydrostatic water table. Use γw = 9.8 kN/m³. Find gauge pore pressure.','kPa',29.4,0.05,'u = γw z = 9.8 × 3 = 29.4 kPa.'),
  calc('At-rest stress','K0 = 0.45 and vertical effective stress is 120 kPa. Find horizontal effective stress.','kPa',54,0.05,'σ′h = K0 σ′v = 0.45 × 120 = 54 kPa.'),
  mc('Saturated unit weight','For saturated soil below a hydrostatic water table, which unit weight gives the vertical effective-stress increase per metre?', ['Dry unit weight','Saturated unit weight','Submerged unit weight','Unit weight of water'],'C','γ′ = γsat − γw. The remaining weight carried by the skeleton determines the effective stress increase.')
 ],
 7: [
  calc('2:1 method','A 4 m × 6 m footing applies a uniform pressure of 120 kPa. Estimate the vertical stress increment at depth 2 m using the 2:1 method beneath the footing.','kPa',60,0.05,'Δσ = qBL/[(B+z)(L+z)] = 120×4×6/(6×8) = 60 kPa.'),
  mc('Boussinesq','Which principle allows stress increments from separate rectangular loads to be added?', ['Conservation of mass alone','Hooke’s law alone','Superposition in a linear elastic medium','Darcy’s law'],'C','Linear elastic stress solutions may be superposed under the assumptions of the model.'),
  mc('Stress distribution','For a fixed surface point load in a homogeneous elastic half-space, the vertical stress directly below the load generally does what as depth increases?', ['Increases','Decreases','Remains constant','Becomes exactly zero at 1 m'],'B','For r = 0, Δσz = 3Q/(2πz²), which decreases as depth increases.'),
  calc('Point load','A vertical surface point load Q = 200 kN acts on an elastic half-space. Calculate Boussinesq vertical stress directly below it at z = 2 m.','kPa',600/(8*Math.PI),0.05,'For r = 0, Δσz = 3Q/(2πz²) = 600/(8π) = 23.87 kPa.'),
  mc('Corner influence factors','To find stress beneath the centre of a uniformly loaded rectangle using a corner influence chart, how should the rectangle be treated?', ['Use one full corner rectangle','Ignore three quarters','Use only its perimeter','Divide it into four rectangles with the observation point as their common corner and add'],'D','Superpose the four corner contributions, using each quadrant’s dimensions.')
 ],
 8: [
  calc('Total head','At one point elevation head is 1.2 m and pressure head is 2.8 m. Neglect velocity head. Find total head.','m',4,0.01,'h = z + u/γw = 1.2 + 2.8 = 4.0 m.'),
  calc('Hydraulic gradient','Head drops 1.5 m along a 5 m seepage path. Find the magnitude of hydraulic gradient.','',0.3,0.005,'i = Δh/L = 1.5/5 = 0.3.'),
  calc('Darcy discharge','k = 0.0002 m/s, i = 0.25 and cross-section A = 3 m². Find Darcy discharge.','m³/s',0.00015,0.0000005,'Q = kiA = 0.0002 × 0.25 × 3 = 0.00015 m³/s.'),
  mc('Flow direction','Water flows through saturated soil from:', ['Higher total head to lower total head','Higher elevation always','Lower pressure to higher pressure always','Lower total head to higher total head'],'A','Flow is driven by the gradient in total hydraulic head, not elevation or pressure alone.'),
  calc('Seepage velocity','Darcy velocity is 0.00012 m/s and porosity is 0.30. Find seepage velocity assuming saturated flow.','m/s',0.0004,0.0000005,'vs = v/n = 0.00012/0.30 = 0.00040 m/s.')
 ],
 9: [
  calc('Flow-net discharge','A flow net has Nf = 4 flow channels and Nd = 12 potential drops. Total head difference is 6 m and k = 0.000006 m/s. Find discharge per metre width.','m³/s/m',0.000012,0.00000005,'q = kH Nf/Nd = 0.000006 × 6 × 4/12 = 0.000012 m³/s/m.'),
  calc('Head loss per drop','A flow net has total head drop 4.8 m and 12 equal potential drops. Find head loss per drop.','m',0.4,0.005,'Δh = H/Nd = 4.8/12 = 0.40 m.'),
  calc('Exit gradient','The last complete potential drop is 0.3 m across an exit cell 0.75 m long in the flow direction. Find exit gradient.','',0.4,0.005,'iexit = Δh/length = 0.3/0.75 = 0.40.'),
  mc('Impermeable boundary','In an isotropic flow net, an impermeable boundary is a:', ['Constant-head boundary','Flow line','Potential drop','Water table in every case'],'B','No water can cross an impermeable boundary, so it is a streamline (flow line).'),
  calc('Quick condition','Gs = 2.65 and e = 0.65. Find the critical hydraulic gradient for upward seepage.','',1,0.005,'ic = (Gs − 1)/(1 + e) = 1.65/1.65 = 1.')
 ],
 10: [
  calc('Overconsolidation ratio','Preconsolidation stress is 180 kPa and current effective vertical stress is 120 kPa. Find OCR.','',1.5,0.005,'OCR = σ′p/σ′v0 = 180/120 = 1.5.'),
  calc('Settlement','A normally consolidated clay layer is 4 m thick, e0 = 0.8, Cc = 0.25, initial effective stress 100 kPa and final 200 kPa. Calculate primary settlement in mm.','mm',4000*0.25/1.8*Math.log10(2),1,'Sc = H Cc/(1+e0) log10(σ′f/σ′0) = 167.24 mm.'),
  mc('Compression index','For an overconsolidated clay loaded only below preconsolidation stress, which index normally governs recompression settlement?', ['Cc','Cr or Cs','Gs','K0'],'B','Use the recompression or swelling index below preconsolidation stress; Cc applies to virgin compression.'),
  mc('Consolidation mechanism','Primary consolidation in saturated clay is primarily caused by:', ['Loss of solids','Immediate crushing of all grains','Evaporation into the atmosphere','Dissipation of excess pore pressure and transfer of stress to the soil skeleton'],'D','Water drainage dissipates excess pore pressure and raises effective stress, causing volume change.'),
  calc('Volume change','A 3 m clay layer has e0 = 0.90 and final void ratio 0.81. Estimate one-dimensional settlement in mm.','mm',3000*0.09/1.9,0.5,'Settlement = H Δe/(1+e0) = 3000 × 0.09/1.9 = 142.1 mm.')
 ],
 11: [
  mc('Drainage path','A 6 m clay layer drains freely at both top and bottom. What is the maximum drainage path?', ['12 m','6 m','3 m','1.5 m'],'C','For double drainage Hdr = H/2 = 3 m.'),
  calc('Time factor','cv = 0.000001 m²/s, elapsed time = 400000 s and drainage path Hdr = 2 m. Find Tv.','',0.1,0.002,'Tv = cv t/Hdr² = 0.000001×400000/4 = 0.10.'),
  calc('Time to consolidate','For a specified average degree of consolidation, Tv = 0.197. Use cv = 0.000002 m²/s and Hdr = 2 m. Find time in seconds.','s',394000,50,'t = Tv Hdr²/cv = 0.197 × 4/0.000002 = 394000 s.'),
  mc('Drainage effect','For identical soil, if drainage path is halved, time to achieve the same average degree of consolidation becomes:', ['One quarter','One half','Twice','Four times'],'A','Consolidation time is proportional to Hdr² for fixed Tv and cv.'),
  calc('Settlement at time t','Ultimate primary settlement is 160 mm. Average degree of consolidation is 65%. Find primary settlement achieved.','mm',104,0.2,'S(t) = Uaverage S∞ = 0.65×160 = 104 mm.')
 ],
 12: [
  calc('Mohr-Coulomb','Effective cohesion c′ = 12 kPa, effective normal stress 100 kPa and friction angle φ′ = 30°. Find failure shear stress.','kPa',12+100*Math.tan(Math.PI/6),0.05,'τf = c′ + σ′n tan φ′ = 12 + 100 tan30° = 69.74 kPa.'),
  mc('Direct shear','A direct shear box test generally imposes failure approximately on:', ['Any arbitrarily oriented plane','A predetermined horizontal plane','A vertical plane only','A principal plane always'],'B','The split shear box imposes a shear plane near the horizontal split.'),
  calc('Corrected area','A square shear box is 60 mm wide and 60 mm long. Horizontal displacement is 4 mm along the length. Find overlap area.','mm²',3360,0.5,'Ac = 60×(60−4) = 3360 mm².'),
  calc('Shear stress','A shear force of 180 N acts on a corrected area of 0.003 m². Find shear stress.','kPa',60,0.05,'τ = F/A = 180/0.003 = 60000 Pa = 60 kPa.'),
  mc('Undrained strength','In a total-stress φu = 0 idealisation of saturated clay, failure shear stress equals:', ['Total normal stress','Effective normal stress','Undrained shear strength su','Zero in all cases'],'C','With φu = 0, the horizontal total-stress failure line is τf = su.')
 ],
 13: [
  mc('Triaxial terminology','What does a consolidated undrained (CU) triaxial test permit?', ['Drainage during consolidation, but not during shear','Drainage in both stages','Drainage in neither stage','Drainage only during shear'],'A','CU means drained consolidation followed by undrained shearing.'),
  calc('Deviator stress','At failure, major total principal stress is 300 kPa and confining stress is 100 kPa. Find deviator stress.','kPa',200,0.05,'q = σ1 − σ3 = 300 − 100 = 200 kPa.'),
  calc('Effective confinement','Total confining stress is 160 kPa and gauge pore pressure is 70 kPa. Find effective minor principal stress.','kPa',90,0.05,'σ′3 = σ3 − u = 160 − 70 = 90 kPa.'),
  mc('Pore water pressure','In a saturated undrained triaxial shear test, why is measuring pore pressure helpful?', ['It gives total stress without a load cell','It permits effective stresses to be calculated','It proves excess pressure is always zero','It measures solids volume directly'],'B','Effective principal stresses are total principal stresses minus pore pressure.'),
  calc('Undrained strength','For saturated clay with φu = 0, an undrained triaxial test has σ1 − σ3 = 140 kPa at failure. Find su.','kPa',70,0.05,'su is the Mohr circle radius at failure = (σ1−σ3)/2 = 70 kPa.')
 ],
 14: [
  calc('Mean effective stress','Using p′ = (σ′1 + 2σ′3)/3 for axisymmetric triaxial conditions, find p′ if σ′1 = 210 kPa and σ′3 = 90 kPa.','kPa',130,0.05,'p′ = (210 + 2×90)/3 = 130 kPa.'),
  calc('Skempton B','In an undrained isotropic stress increment test, Δσ3 = 80 kPa and Δu = 64 kPa. Find B.','',0.8,0.005,'For Δσ1 = Δσ3, B = Δu/Δσ3 = 64/80 = 0.80.'),
  calc('Skempton A','During saturated undrained triaxial shearing at constant confinement, use B = 1. Deviator increment is 200 kPa and Δu = 80 kPa. Find A.','',0.4,0.005,'Δu = B[Δσ3 + A(Δσ1−Δσ3)] = A×200 → A = 0.40.'),
  mc('Stress paths','For the convention p = (σ1 + 2σ3)/3 and q = σ1 − σ3, what does subtraction of a uniform pore pressure u do?', ['Changes q only','Increases p by u','Decreases p by u and leaves q unchanged','Decreases both p and q by u'],'C','p′ = p − u, q′ = q because the pore pressure cancels in the principal stress difference.'),
  mc('Stress path diagram','Why must you check how p and q are defined in the supplied course chart?', ['The definitions may differ between stress-path conventions','They are always identical to porosity and saturation','They are dimensionless in all conventions','They never affect plotted coordinates'],'A','Common conventions include triaxial mean stress and Mohr-centre/shear-radius coordinates. Use the specific course definition.')
 ],
 15: [
  mc('Factor of safety','A factor of safety against sliding is normally the ratio of:', ['Driving to resisting','Resisting to driving','Total stress to pore pressure','Water content to porosity'],'B','FS = available resistance / mobilised driving demand.'),
  calc('Infinite slope','For a dry cohesionless infinite slope, φ′ = 34° and slope angle β = 25°. Use FS = tanφ′/tanβ. Find FS.','',Math.tan(34*Math.PI/180)/Math.tan(25*Math.PI/180),0.01,'FS = tan34°/tan25° ≈ 1.45.'),
  mc('Water table','In an effective-stress slope analysis, an increase in pore pressure with other factors unchanged generally:', ['Increases available shear strength','Has no effect on stability','Always increases total soil mass by exactly the same amount','Reduces available frictional shear strength'],'D','Greater u reduces effective normal stress, and therefore σ′n tanφ′.'),
  calc('Method of slices','For a simplified slice calculation, W = 80 kN/m and base angle α = 30°. Find the magnitude of its driving component W sin α.','kN/m',40,0.05,'Driving component = W sin30° = 80×0.5 = 40 kN/m.'),
  mc('Charts','Before reading a Taylor stability chart, which inputs should be checked?', ['Only the colour of the plot','Only the soil mass','Slope angle, friction or undrained assumptions, and depth factor as applicable','Porosity alone'],'C','Chart selection and axes depend on geometry, shear-strength model and the relevant depth ratio.')
 ]
};
export const summerPracticeSets = () => Object.fromEntries(Object.entries(bank).map(([topic, questions]) =>
 ['CVEN3202/' + topic, questions.map((question,index)=>({...question,id:'summer-soil-'+topic+'-'+(index+1)}))]));
