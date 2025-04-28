import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { DistrictInfoDialogComponent } from "./district-info-dialog/district-info-dialog.component";
import { MatDialog } from "@angular/material/dialog";
@Component({
  selector: "app-expropriation-rwanda-map",
  templateUrl: "./expropriation-rwanda-map-data.component.html",
  styleUrls: ["./expropriation-rwanda-map-data.component.scss"],
})
export class ExpropriationRwandaMapComponent implements OnInit {
  showDistrictReportPopup = false;
  districtId = ''
  districtName = ''
  districtEntities: any[] = [];

  data = {
    Nyarugenge: "0101",
    NyarugengeColor: "40",
    Gasabo: "0102",
    GasaboColor: "19",
    Kicukiro: "0103",
    KicukiroColor: "23",
    Nyanza: "0201",
    NyanzaColor: "67",
    Gisagara: "0202",
    GisagaraColor: "34",
    Nyaruguru: "0203",
    NyaruguruColor: "56",
    Huye: "0204",
    HuyeColor: "34",
    Nyamagabe: "0205",
    NyamagabeColor: "20",
    Ruhango: "0206",
    RuhangoColor: "67",
    Muhanga: "0207",
    MuhangaColor: "35",
    Kamonyi: "0208",
    KamonyiColor: "10",
    Karongi: "0301",
    KarongiColor: "20",
    Rutsiro: "0302",
    RutsiroColor: "77",
    Rubavu: "0303",
    RubavuColor: "77",
    Nyabihu: "0304",
    NyabihuColor: "76",
    Ngororero: "0305",
    NgororeroColor: "27",
    Rusizi: "0306",
    RusiziColor: "60",
    Nyamasheke: "0307",
    NyamashekeColor: "34",
    Rulindo: "0401",
    RulindoColor: "66",
    Gakenke: "0402",
    GakenkeColor: "66",
    Musanze: "0403",
    MusanzeColor: "88",
    Burera: "0404",
    BureraColor: "99",
    Gicumbi: "0405",
    GicumbiColor: "88",
    Rwamagana: "0501",
    RwamaganaColor: "77",
    Nyagatare: "0502",
    NyagatareColor: "80",
    Gatsibo: "0503",
    GatsiboColor: "67",
    Kayonza: "0504",
    KayonzaColor: "55",
    Kirehe: "0505",
    KireheColor: "45",
    Ngoma: "0506",
    NgomaColor: "44",
    Bugesera: "0507",
    BugeseraColor: "88",
  };

  color = 1;
  backgroundColor: string = 'blue';


  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private dialog: MatDialog

  ) {
    this.districtEntities = [];
  }

  ngOnInit() {}

  onViewData(id: any, name: any) {
    // console.log('hellooooo', id);
    // console.log('hellooooo', name);
    const dialogRef = this.dialog.open(DistrictInfoDialogComponent, {
      width: '400px',
      data: { name, ...id }
    });
   }


  closeReport() {
    this.showDistrictReportPopup = false;
  }
}
