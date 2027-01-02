import { Component, OnInit } from '@angular/core';
import {HttpErrorResponse} from '@angular/common/http';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import {MatFormFieldModule} from '@angular/material/form-field';
import {UsuarioService} from '../../service/usuario.service';
import {SnackbarService} from '../../shared/service/snack-bar.service';

@Component({
  selector: 'app-cadastro-gleba',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './cadastro.component.html',
  styleUrls: ['./cadastro.component.scss']
})
export class CadastroComponent implements OnInit {
  cadastroForm!: FormGroup;
  esconderSenha = true;
  erroCadastro = '';
  enviando = false;


  constructor(
    private fb: FormBuilder,
    private router: Router,
    private readonly snackBar: SnackbarService,
    private readonly  service: UsuarioService
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    this.cadastroForm = this.fb.group({
      username: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit(): void {
    if (this.cadastroForm.valid && !this.enviando) {
      this.erroCadastro = '';
      this.enviando = true;
      // Objeto pronto com a estrutura exata exigida
      const payloadCadastro = this.cadastroForm.value;
      this.service.cadastrar(payloadCadastro).subscribe({
        next: (response) => {
          this.enviando = false;
          this.snackBar.success(response)
          this.router.navigate(['/consulta-car']);
        },
        error: (err: HttpErrorResponse) => {
          this.enviando = false;
          const detalhe: unknown = err.error?.detail;
          if (typeof detalhe === 'string' && detalhe.trim()) {
            this.erroCadastro = detalhe;
          } else if (err.status === 0) {
            this.erroCadastro = 'Não foi possível acessar o serviço de cadastro.';
          } else {
            this.erroCadastro = `Não foi possível concluir o cadastro (HTTP ${err.status}).`;
          }
        }
      })
    }
  }

  voltar(): void {
    this.router.navigate(['/home']);
  }
}
