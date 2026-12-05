import customtkinter as ctk

#aparecia

ctk.set_appearance_mode("dark")


#criacao da janela principal

tela = ctk.CTk()

tela.title("Login")

tela.geometry("500x500")


#label_ingresso

label_ingresso = ctk.CTkLabel(tela, text="Tempo de ingresso")

label_ingresso.pack(pady = 10)

campo_ingresso = ctk.CTkEntry(tela, placeholder_text="Digite o tempo de ingresso")
campo_ingresso.pack(pady= 10)

#label_deuração

label_duracao = ctk.CTkLabel(tela, text="Duração")
label_duracao.pack(pady = 10)

campo_duracao = ctk.CTkEntry(tela, placeholder_text="Digite a duração    ")

campo_duracao.pack(pady = 10)










#roda o programa

tela.mainloop()